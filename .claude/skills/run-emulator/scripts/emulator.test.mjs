import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'emulator.mjs')
const EMPTY_FOLDER = fs.mkdtempSync(path.join(os.tmpdir(), 'aqelyth-emulator-test-'))
const WITHOUT_SDK = { ...process.env, LOCALAPPDATA: EMPTY_FOLDER, TEMP: EMPTY_FOLDER, TMP: EMPTY_FOLDER }

after(() => fs.rmSync(EMPTY_FOLDER, { recursive: true }))

function run(args) {
  return spawnSync(process.execPath, [SCRIPT, ...args], { env: WITHOUT_SDK, encoding: 'utf8' })
}

const VALID = [
  ['start'],
  ['install'],
  ['open'],
  ['close'],
  ['app-list'],
  ['screenshot', 'greeting-es-2'],
  ['language', 'en'],
  ['language', 'es'],
  ['theme', 'light'],
  ['theme', 'dark'],
  ['rotation', 'portrait'],
  ['rotation', 'landscape'],
  ['font', 'normal'],
  ['font', 'largest'],
  ['reset'],
  ['stop'],
]

const INVALID = [
  [],
  ['unknown'],
  ['constructor'],
  ['start', 'extra'],
  ['stop', ''],
  ['language'],
  ['language', 'fr'],
  ['language', 'es', 'en'],
  ['theme', 'toString'],
  ['rotation', '1'],
  ['font', '2.0'],
  ['screenshot'],
  ['screenshot', ''],
  ['screenshot', '../greeting'],
  ['screenshot', '..\\greeting'],
  ['screenshot', 'C:\\greeting'],
  ['screenshot', '/greeting'],
  ['screenshot', 'greeting.png'],
  ['screenshot', '--help'],
  ['screenshot', 'a\nb'],
]

for (const args of VALID) {
  test(`GIVEN no Android SDK WHEN ${JSON.stringify(args)} is run THEN it is accepted and says what is missing`, () => {
    const { status, stderr } = run(args)
    assert.equal(status, 1)
    assert.equal(stderr.trim(), 'Failed: The Android SDK was not found.')
  })
}

for (const args of INVALID) {
  test(`GIVEN any computer WHEN ${JSON.stringify(args)} is run THEN it is rejected with the list of subcommands`, () => {
    const { status, stderr } = run(args)
    assert.equal(status, 1)
    assert.match(stderr, /^Failed: Unknown subcommand\.\nSubcommands:/)
  })
}
