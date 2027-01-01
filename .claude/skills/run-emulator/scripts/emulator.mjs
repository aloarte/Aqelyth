import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { readLockPid, removeLockOf } from './emulator-lock.mjs'

const AVD = 'Galaxy_S25'
const APP = 'com.devalr.aqelyth'
const LAUNCHER = 'com.google.android.apps.nexuslauncher'
const BOOT_LIMIT_MS = 240_000
const DRAW_LIMIT_MS = 30_000
const SETTLE_MS = 2_000
const APP_LIST_ATTEMPTS = 3

const REPOSITORY = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..')
const APK = path.join(REPOSITORY, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk')
const SDK = path.join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk')
const ADB = path.join(SDK, 'platform-tools', 'adb.exe')
const EMULATOR = path.join(SDK, 'emulator', 'emulator.exe')
const LOCK = path.join(os.homedir(), '.android', 'avd', 'Galaxy_S25.avd', 'hardware-qemu.ini.lock')
const WORK_FOLDER =path.join(os.tmpdir(), 'aqelyth-emulator')
const SCREENSHOTS = path.join(WORK_FOLDER, 'screenshots')
const STATE_FILE = path.join(WORK_FOLDER, 'state.json')

const USAGE = `Subcommands:
  start
  install
  open
  close
  app-list
  screenshot <name>               lowercase letters, numbers and hyphens
  language en|es
  theme light|dark
  rotation portrait|landscape
  font normal|largest
  reset
  stop`

const LOCALES = { en: 'en-US', es: 'es-ES' }
const NIGHT_MODES = { light: 'no', dark: 'yes' }
const ROTATIONS = { portrait: '0', landscape: '1' }
const FONT_SCALES = { normal: '1.0', largest: '2.0' }

const COMMANDS = {
  start: { run: start },
  install: { run: install },
  open: { run: open },
  close: { run: close },
  'app-list': { run: showAppList },
  screenshot: { run: takeScreenshot, accepts: (name) => /^[a-z0-9][a-z0-9-]*$/.test(name) },
  language: { run: changeLanguage, accepts: (value) => Object.hasOwn(LOCALES, value) },
  theme: { run: changeTheme, accepts: (value) => Object.hasOwn(NIGHT_MODES, value) },
  rotation: { run: changeRotation, accepts: (value) => Object.hasOwn(ROTATIONS, value) },
  font: { run: changeFont, accepts: (value) => Object.hasOwn(FONT_SCALES, value) },
  reset: { run: reset },
  stop: { run: stop },
}

async function main([name, ...values]) {
  const command = Object.hasOwn(COMMANDS, name ?? '') ? COMMANDS[name] : null
  const isValid = command && (command.accepts ? values.length === 1 && command.accepts(values[0]) : values.length === 0)
  if (!isValid) throw new Error(`Unknown subcommand.\n${USAGE}`)
  if (!fs.existsSync(ADB) || !fs.existsSync(EMULATOR)) throw new Error('The Android SDK was not found.')
  console.log(await command.run(values[0]))
}

async function start() {
  if (findEmulator()) {
    await waitForBoot()
    return 'The emulator was already open.'
  }

  const emulator = spawn(EMULATOR, ['-avd', AVD, '-no-snapshot-save', '-no-boot-anim'], { detached: true, stdio: 'ignore' })
  emulator.unref()
  writeState({ startedPid: emulator.pid })
  await waitForBoot(emulator)
  const emulatorPid = readLockPid(LOCK)
  if (isEmulator(emulatorPid)) writeState({ startedPid: emulator.pid, emulatorPid })
  return 'The script opened the emulator.'
}

async function waitForBoot(startedEmulator) {
  const limit = Date.now() + BOOT_LIMIT_MS
  while (Date.now() < limit) {
    if (startedEmulator && startedEmulator.exitCode !== null) throw new Error('The emulator closed while it was starting.')
    const serial = findEmulator()
    if (serial && adb(['-s', serial, 'shell', 'getprop', 'sys.boot_completed']).output === '1') return
    await sleep(1_000)
  }
  throw new Error('The emulator did not finish starting in time.')
}

function install() {
  const serial = requireEmulator()
  const build = spawnSync('cmd.exe', ['/c', '.\\gradlew.bat', 'assembleDebug'], {
    cwd: REPOSITORY,
    env: { ...process.env, ANDROID_HOME: SDK },
    stdio: 'ignore',
  })
  if (build.status !== 0) throw new Error('The app does not build.')
  if (!adb(['-s', serial, 'install', '-r', APK]).succeeded) throw new Error('The app builds, but it could not be installed.')
  return 'The app is installed.'
}

async function open() {
  const { output } = shell('am', 'start', '-W', '-n', `${APP}/.MainActivity`)
  if (!output.includes('Status: ok')) throw new Error('The app could not be opened. Check that it is installed.')
  const limit = Date.now() + DRAW_LIMIT_MS
  while (!isAppDrawn()) {
    if (Date.now() > limit) throw new Error('The app did not draw its screen in time.')
    await sleep(500)
  }
  return 'The app is open.'
}

function isAppDrawn() {
  const activities = change('dumpsys', 'activity', 'activities')
  const isAppInFront = activities.match(/topResumedActivity=(.*)/)?.[1].includes(`${APP}/`) ?? false
  return isAppInFront && /mVisibleRequested=true.* reportedDrawn=true/.test(activities)
}

function close() {
  change('am', 'force-stop', APP)
  return 'The app is closed.'
}

async function showAppList() {
  for (let attempt = 1; attempt <= APP_LIST_ATTEMPTS; attempt++) {
    // KEYCODE_ALL_APPS closes the list if it is already open, and may leave it closed if the home screen is still loading.
    // That is why every attempt starts from the home screen and checks the result.
    change('input', 'keyevent', 'KEYCODE_HOME')
    await sleep(SETTLE_MS)
    change('input', 'keyevent', 'KEYCODE_ALL_APPS')
    await sleep(SETTLE_MS)
    if (isAppListOpen()) return 'The list of apps is open.'
  }
  throw new Error('The list of apps could not be opened.')
}

function isAppListOpen() {
  const focusedWindow = change('dumpsys', 'window').match(/mCurrentFocus=(.*)/)?.[1] ?? ''
  const isListState = /^\s*mState:AllApps\s*$/m.test(change('dumpsys', 'activity', LAUNCHER))
  return focusedWindow.includes(LAUNCHER) && isListState
}

async function takeScreenshot(name) {
  const serial = requireEmulator()
  await sleep(SETTLE_MS)
  const { status, stdout } = spawnSync(ADB, ['-s', serial, 'exec-out', 'screencap', '-p'], { maxBuffer: 64 * 1024 * 1024 })
  if (status !== 0 || stdout.length === 0) throw new Error('The screenshot could not be taken.')
  const file = path.join(SCREENSHOTS, `${name}.png`)
  fs.mkdirSync(SCREENSHOTS, { recursive: true })
  fs.writeFileSync(file, stdout)
  return file
}

function changeLanguage(language) {
  saveOriginalSettings()
  setLocale(LOCALES[language])
  if (readLocale() !== LOCALES[language]) throw new Error('The language could not be changed. Check that the app is installed.')
  return `The language of the app is ${language}.`
}

function changeTheme(theme) {
  saveOriginalSettings()
  change('cmd', 'uimode', 'night', NIGHT_MODES[theme])
  return `The theme of the system is ${theme}.`
}

function changeRotation(rotation) {
  saveOriginalSettings()
  writeSetting('accelerometer_rotation', '0')
  writeSetting('user_rotation', ROTATIONS[rotation])
  return `The rotation is ${rotation}.`
}

function changeFont(size) {
  saveOriginalSettings()
  writeSetting('font_scale', FONT_SCALES[size])
  return `The font size is ${size}.`
}

function reset() {
  requireEmulator()
  const { original, ...state } = readState()
  if (!original) return 'There are no settings to restore.'
  setLocale(original.locale)
  change('cmd', 'uimode', 'night', original.nightMode)
  for (const [name, value] of Object.entries(original.settings)) writeSetting(name, value)
  writeState(state)
  return 'The original settings are restored.'
}

async function stop() {
  const serial = findEmulator()
  if (!serial) {
    if (isEmulator(readLockPid(LOCK))) throw new Error('The emulator is running, but adb does not see it.')
    requireNoLock()
    return 'The emulator is already closed.'
  }

  reset()
  const { startedPid, emulatorPid } = readState()
  if (!isRunning(startedPid)) return 'The emulator stays open, because this script did not start it.'
  adb(['-s', serial, 'emu', 'kill'])
  const limit = Date.now() + 60_000
  while (isRunning(startedPid) || isEmulator(emulatorPid)) {
    if (Date.now() > limit) throw new Error('The emulator did not close.')
    await sleep(1_000)
  }
  writeState({})
  // The emulator sometimes ends without removing its lock. If Windows gives the same number to another process,
  // Android Studio believes that the emulator is still running and refuses to open it.
  removeLockOf(emulatorPid, LOCK)
  requireNoLock()
  return 'The emulator is closed.'
}

function requireNoLock() {
  if (!fs.existsSync(LOCK)) return
  throw new Error('The emulator is closed, but hardware-qemu.ini.lock is still in its folder. It was not deleted.')
}

function saveOriginalSettings() {
  const state = readState()
  if (state.original) return
  const settings = ['font_scale', 'user_rotation', 'accelerometer_rotation'].map((name) => [name, readSetting(name)])
  const nightMode = change('cmd', 'uimode', 'night').replace('Night mode: ', '')
  writeState({ ...state, original: { locale: readLocale(), nightMode, settings: Object.fromEntries(settings) } })
}

function readLocale() {
  return change('cmd', 'locale', 'get-app-locales', APP).match(/\[(.*)\]/)?.[1] ?? ''
}

function setLocale(locale) {
  change('cmd', 'locale', 'set-app-locales', APP, '--user', '0', '--locales', `'${locale}'`)
}

function readSetting(name) {
  return change('settings', 'get', 'system', name)
}

function writeSetting(name, value) {
  if (value === 'null') change('settings', 'delete', 'system', name)
  else change('settings', 'put', 'system', name, value)
}

function change(...command) {
  const { succeeded, output } = shell(...command)
  if (!succeeded) throw new Error(`The emulator rejected the command: ${command.join(' ')}`)
  return output
}

function shell(...command) {
  return adb(['-s', requireEmulator(), 'shell', ...command])
}

function requireEmulator() {
  const serial = findEmulator()
  if (!serial) throw new Error('The emulator is not open. Run start first.')
  return serial
}

function findEmulator() {
  const serials = adb(['devices']).output.match(/^emulator-\d+/gm) ?? []
  return serials.find((serial) => adb(['-s', serial, 'emu', 'avd', 'name']).output.split(/[\r\n]/)[0] === AVD)
}

function adb(args) {
  const { status, stdout } = spawnSync(ADB, args, { encoding: 'utf8' })
  return { succeeded: status === 0, output: (stdout ?? '').trim() }
}

function isRunning(pid) {
  if (!pid) return false
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

function isEmulator(pid) {
  if (!pid) return false
  const { status, stdout } = spawnSync('tasklist', ['/FI', `PID eq ${pid}`, '/FO', 'CSV', '/NH'], { encoding: 'utf8' })
  if (status !== 0) throw new Error('The running processes could not be checked.')
  return stdout.includes('"qemu-system-')
}

function readState() {
  return fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : {}
}

function writeState(state) {
  fs.mkdirSync(WORK_FOLDER, { recursive: true })
  fs.writeFileSync(STATE_FILE, JSON.stringify(state))
}

try {
  await main(process.argv.slice(2))
} catch (error) {
  console.error(`Failed: ${error.message}`)
  process.exitCode = 1
}
