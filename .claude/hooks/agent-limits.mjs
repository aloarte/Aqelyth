import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const REPOSITORY = realPath(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'))
const TEMPORARY_FOLDER = realPath(os.tmpdir())
const EMULATOR_LOCK = realPath(path.join(os.homedir(), '.android', 'avd', 'Galaxy_S25.avd', 'hardware-qemu.ini.lock'))

const MAIN_AGENT = 'po'

const ROOT_GRADLE_FILE = /^([^/]+\.gradle(\.kts)?|gradle\.properties|gradlew(\.bat)?)$/
const CODE = [/^(app|core|feature|catalog|build-logic|gradle|site)(\/|$)/, ROOT_GRADLE_FILE]
const DESIGN_SYSTEM = /^core\/designsystem(\/|$)/
const IMAGE_FILE = /\.(png|jpe?g|webp)$/
const IMAGE_GLOB = /^[^!]*\.((png|jpe?g|webp)|\{(png|jpe?g|webp)(,(png|jpe?g|webp))*\})$/
const HARNESS = /^(claude\.md|\.claude(\/.*)?)$/

const WRITE_AREAS = {
  po: {
    paths: [
      /^docs\/(vision|roadmap)\.md$/,
      /^docs\/(decisions|designsystem)\/./,
      /^docs\/features\/(.+\/)?spec\.md$/,
      /^site\/./,
      /^readme\.md$/,
      /^\.gitignore$/,
    ],
    summary:
      'docs/vision.md, docs/roadmap.md, docs/decisions/, docs/designsystem/, spec.md files under docs/features/, site/, README.md and .gitignore',
    advice: 'Delegate the change to the agent that owns the file.',
    canAskForHarness: true,
  },
  product: {
    paths: [/^docs\/features\/(.+\/)?(design|report)\.md$/, /^docs\/features\/(.+\/)?mockups\/./, /^e2e\/./],
    summary: 'design.md and report.md files and mockups/ folders under docs/features/, and e2e/',
    advice: 'Report the change you need to po.',
    canAskForHarness: false,
  },
  'android-dev': {
    paths: [
      /^docs\/features\/(.+\/)?plan\.md$/,
      /^(app|core|feature|catalog|build-logic|gradle|\.github)\/./,
      ROOT_GRADLE_FILE,
      /^(config\/detekt\/.+|detekt[^/]*\.ya?ml)$/,
    ],
    summary:
      'plan.md files under docs/features/, app/, core/, feature/, catalog/, build-logic/, gradle/, .github/, the Gradle files in the root and the detekt configuration (config/detekt/ or detekt*.yml in the root)',
    advice: 'Report the change you need to po.',
    canAskForHarness: true,
  },
}

const PRODUCT_ALLOWED_COMMAND =
  /^node \.claude\/skills\/run-emulator\/scripts\/emulator\.mjs (start|install|open|close|app-list|screenshot [a-z0-9][a-z0-9-]*|language (en|es)|theme (light|dark)|rotation (portrait|landscape)|font (normal|largest)|reset|stop)$/

const FORBIDDEN_GIT = ['commit', 'push', 'merge']
const FORBIDDEN_GH_PR = ['create', 'new', 'merge']
const GIT_OPTIONS_WITH_VALUE = ['-c', '--git-dir', '--work-tree', '--namespace', '--config-env', '--attr-source']
const GH_OPTIONS_WITH_VALUE = ['-r', '--repo']
const SHELLS = ['bash', 'sh', 'zsh', 'dash', 'eval', 'cmd', 'powershell', 'pwsh', 'iex', 'invoke-expression']
const WINDOWS_SHELLS = ['cmd', 'powershell', 'pwsh', 'iex', 'invoke-expression']

const DELETE_PROGRAMS = ['rm', 'rmdir', 'unlink', 'del', 'rd', 'erase', 'remove-item', 'ri']
const FOLDER_PROGRAMS = ['cd', 'chdir', 'pushd', 'popd', 'set-location', 'push-location', 'pop-location', 'sl']
const SHELL_KEYWORDS = ['if', 'then', 'elif', 'else', 'while', 'until', 'do', '!']
const WRAPPERS = ['sudo', 'env', 'command', 'builtin', 'exec', 'nohup', 'time', 'timeout', 'xargs']
const POWERSHELL_OPTIONS_WITH_VALUE = ['-filter', '-include', '-exclude', '-erroraction', '-ea']
const UNKNOWN = '\0'

function main() {
  let result
  try {
    result = decide(JSON.parse(fs.readFileSync(0, 'utf8')))
  } catch (error) {
    result = deny(
      'Hook failure',
      `the agent limits could not be checked (${error.message}).`,
      'Do not look for a way around it. Report this message to the stakeholder.',
    )
  }
  if (result) {
    process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', ...result } }))
  }
}

function decide(input) {
  const agent = agentOf(input)
  const cwd = input.cwd ?? REPOSITORY
  const toolInput = input.tool_input

  switch (requiredText(input, 'tool_name')) {
    case 'Bash':
    case 'PowerShell':
      return checkCommand(agent, input.tool_name, requiredText(toolInput, 'command'), cwd)
    case 'Write':
    case 'Edit':
      return checkWrite(agent, locate(cwd, requiredText(toolInput, 'file_path')))
    case 'Read':
      return checkRead(agent, locate(cwd, requiredText(toolInput, 'file_path')))
    case 'Grep':
      return checkSearch(agent, locate(cwd, toolInput.path ?? '.'))
    case 'Glob':
      return checkGlob(agent, locate(cwd, toolInput.path ?? '.'), requiredText(toolInput, 'pattern'))
    default:
      return null
  }
}

function agentOf(input) {
  if (input.agent_type) return input.agent_type
  if (input.agent_id) throw new Error('the subagent has no agent_type')
  return MAIN_AGENT
}

function requiredText(source, field) {
  const value = source?.[field]
  if (typeof value !== 'string' || value === '') throw new Error(`${field} is missing`)
  return value
}

function deny(rule, problem, advice) {
  return { permissionDecision: 'deny', permissionDecisionReason: `${rule}: ${problem} ${advice}` }
}

function ask(rule, problem) {
  return { permissionDecision: 'ask', permissionDecisionReason: `${rule}: ${problem}` }
}

function checkCommand(agent, tool, command, cwd) {
  if (publishesChanges(command, tool)) {
    return deny(
      'Git limit',
      'no agent may commit, push, merge, or open or merge PRs.',
      'Leave the changes in the working tree and tell the stakeholder what is ready.',
    )
  }
  if (agent === 'product' && !PRODUCT_ALLOWED_COMMAND.test(command)) {
    return deny(
      'Shell limit for product',
      'it may run only the emulator script, one subcommand at a time and written exactly as in the run-emulator skill.',
      'If the skill does not cover what you need, report it to po and mark what depends on it as not checked.',
    )
  }
  if (deletesOutside(withoutTextBlocks(command), { tool, cwd, variables: new Map() })) {
    return deny(
      'Delete limit',
      'this command deletes something outside the repository, or its target cannot be read from the command.',
      'Only the repository, the system temporary folder and the lock of the Galaxy_S25 emulator are allowed. If the target is there, write its full path. If not, ask the stakeholder to delete it.',
    )
  }
  return null
}

function checkWrite(agent, target) {
  const area = WRITE_AREAS[agent]
  if (!area || target.isOutside || area.paths.some((allowed) => allowed.test(target.relative))) return null
  if (area.canAskForHarness && HARNESS.test(target.relative)) {
    return ask('Harness limit', `${agent} wants to change ${target.relative}, which needs the stakeholder's permission.`)
  }
  return deny(`Write limit for ${agent}`, `${target.relative} is not in its area. It may write only in ${area.summary}.`, area.advice)
}

function checkRead(agent, target) {
  if (agent !== 'product' || !isCode(target)) return null
  if (DESIGN_SYSTEM.test(target.relative) && IMAGE_FILE.test(target.relative)) return null
  return denyReading(target)
}

function checkSearch(agent, target) {
  if (agent !== 'product' || !(isCode(target) || target.containsRepository)) return null
  return denyReading(target)
}

function checkGlob(agent, base, pattern) {
  const target = globTarget(base, pattern)
  const findsOnlyImages = DESIGN_SYSTEM.test(target.relative) && IMAGE_GLOB.test(pattern.toLowerCase())
  return findsOnlyImages ? null : checkSearch(agent, target)
}

function denyReading(target) {
  return deny(
    'Read limit for product',
    `${target.relative || 'the repository root'} is code or a folder that contains it.`,
    'Pass a path such as docs/ or e2e/. The only exception is opening rendered images (.png, .jpg, .webp) in core/designsystem/.',
  )
}

function isCode(target) {
  return !target.isOutside && CODE.some((code) => code.test(target.relative))
}

function globTarget(base, pattern) {
  const segments = pattern.replaceAll('\\', '/').split('/')
  const matchesAtAnyDepth = segments.length === 1
  if (matchesAtAnyDepth) return base

  const firstWildcard = segments.findIndex((segment) => /[*?[\]{}!]/.test(segment))
  const fixed = firstWildcard === -1 ? segments : segments.slice(0, firstWildcard)
  const climbsAfterWildcard = segments.slice(fixed.length).some((segment) => segment.includes('..'))
  return climbsAfterWildcard ? locate(REPOSITORY, '.') : locate(base.absolute, [...fixed, ''].join('/'))
}

function locate(base, target) {
  const absolute = realPath(path.resolve(nativePath(base), nativePath(target)))
  const relative = path.relative(REPOSITORY, absolute).replaceAll('\\', '/').toLowerCase()
  return {
    absolute,
    relative,
    containsRepository: /^(\.\.(\/|$))*$/.test(relative),
    isOutside: path.isAbsolute(relative) || /^\.\.(\/|$)/.test(relative),
  }
}

function nativePath(target) {
  if (process.platform !== 'win32') return target
  return target.replace(/^[\\/]{2}[?.][\\/]/, '').replace(/^\/(?:cygdrive\/|mnt\/)?([a-z])(?=\/|$)/i, '$1:/')
}

function realPath(target) {
  try {
    return fs.realpathSync.native(target)
  } catch {
    const parent = path.dirname(target)
    return parent === target ? target : path.join(realPath(parent), path.basename(target))
  }
}

function publishesChanges(command, tool) {
  return [command, withoutTextBlocks(command)].some((script) => scriptPublishes(script, tool))
}

function withoutTextBlocks(command) {
  return command
    .replace(/<<-?[ \t]*(['"]?)(\w+)\1([^\n]*)\n[\s\S]*?\n[ \t]*\2(?=\r?\n|$)/g, '$3')
    .replace(/@(['"])\r?\n[\s\S]*?\n\1@/g, '_')
}

function scriptPublishes(script, tool) {
  const nested = splitNested(script, tool, '_')
  if (nested) return scriptPublishes(nested.inner, tool) || scriptPublishes(nested.outer, tool)
  return splitCommands(script, tool).some((words) => commandPublishes(words, tool))
}

function splitNested(script, tool, placeholder) {
  const nested = tool === 'PowerShell' ? /\$?\(([^()]*)\)/ : /\$\(([^()]*)\)|(?<!\\)`([^`]*)`/
  const match = nested.exec(script)
  if (!match) return null
  const outer = script.slice(0, match.index) + placeholder + script.slice(match.index + match[0].length)
  return { inner: match[1] ?? match[2], outer }
}

function commandPublishes(words, tool) {
  const programs = words.map(programName)
  const publishes = programs.some((program, index) => {
    const args = words.slice(index + 1)
    if (program === 'git') return FORBIDDEN_GIT.includes(positionals(args, GIT_OPTIONS_WITH_VALUE)[0])
    if (program !== 'gh') return false
    const [group, action] = positionals(args, GH_OPTIONS_WITH_VALUE)
    return group === 'pr' && FORBIDDEN_GH_PR.includes(action)
  })
  const shell = programs.findIndex((program) => SHELLS.includes(program))
  return publishes || (shell !== -1 && scriptPublishes(words.slice(shell + 1).join(' '), tool))
}

// This is a safety net, not a sandbox: it reads the command, so it cannot know what a script or a program deletes.
// The context follows the folder and the variables from one command to the next, to know what each path means.
function deletesOutside(script, context) {
  const nested = splitNested(script, context.tool, UNKNOWN)
  if (nested) {
    const innerContext = { ...context, variables: new Map(context.variables) }
    return deletesOutside(nested.inner, innerContext) || deletesOutside(nested.outer, context)
  }
  const simplified = withoutRedirections(script).replace(/\$\{([\w:]+)\}/g, (_, name) => `$${name}`)
  return splitCommands(simplified, context.tool).some((words) => commandDeletesOutside(words, context))
}

function withoutRedirections(script) {
  return script.replace(/(?<=\s)\d?>{1,2}(&\d|[ \t]*("[^"\n]*"|'[^'\n]*'|[^\s;&|()<>"']+))/g, ' ')
}

function commandDeletesOutside(allWords, context) {
  const words = withoutPrefix(allWords)
  if (words.length === 0 || readVariables(words, context)) return false

  const program = programName(words[0])
  const args = words.slice(1)
  if (FOLDER_PROGRAMS.includes(program)) {
    const [folder] = pathArguments(args)
    context.cwd = folder ? resolveTarget(folder, context) : null
    return false
  }
  if (SHELLS.includes(program)) {
    const tool = WINDOWS_SHELLS.includes(program) ? 'PowerShell' : 'Bash'
    return deletesOutside(shellScript(args), { ...context, tool, variables: new Map(context.variables) })
  }
  if (program === 'find') return findDeletesOutside(args, context)
  if (!DELETE_PROGRAMS.includes(program)) return false

  const targets = pathArguments(args)
  return targets.length === 0 || targets.some((target) => !isDeletable(target, context))
}

function withoutPrefix(words) {
  const start = words.findIndex((word) => !SHELL_KEYWORDS.includes(word))
  const command = start === -1 ? [] : words.slice(start)
  const program = command.findIndex((word) => !/^\w+=/.test(word))
  if (program === -1 || !WRAPPERS.includes(programName(command[program]))) return command.slice(Math.max(program, 0))

  const known = [...DELETE_PROGRAMS, ...SHELLS, 'find']
  const wrapped = command.findIndex((word) => known.includes(programName(word)))
  return wrapped === -1 ? [] : command.slice(wrapped)
}

function readVariables(words, context) {
  const { tool, variables } = context
  if (tool === 'PowerShell') {
    const [, name, isAppended, value] = /^\$((?:env:)?\w+)\n?(\+?)=\n?(.*)$/is.exec(words.join('\n')) ?? []
    if (!name) return false
    variables.set(name.toLowerCase(), isAppended || value.includes('\n') ? UNKNOWN : expand(value, context))
    return true
  }
  if (['for', 'read'].includes(words[0])) {
    words.slice(1).forEach((name) => variables.set(name, UNKNOWN))
    return true
  }
  const assignments = (['export', 'local', 'declare', 'readonly'].includes(words[0]) ? words.slice(1) : words)
    .map((word) => /^(\w+)(\+?)=(.*)$/s.exec(word))
  if (assignments.some((assignment) => !assignment)) return false
  for (const [, name, isAppended, value] of assignments) variables.set(name, isAppended ? UNKNOWN : expand(value, context))
  return true
}

function shellScript(args) {
  const option = args.findIndex((arg) => /^(-[a-z]*c|-command|\/{1,2}[ck])$/i.test(arg))
  return args.slice(option + 1).join(' ')
}

function findDeletesOutside(args, context) {
  const firstOption = args.findIndex((arg) => /^[-(!]/.test(arg) && !/^-[HLP]$/.test(arg))
  const folders = args.slice(0, firstOption === -1 ? args.length : firstOption).filter((arg) => !arg.startsWith('-'))
  const isOutside = (folders.length ? folders : ['.']).some((folder) => !isDeletable(folder, context))
  if (args.includes('-delete')) return isOutside

  const exec = args.findIndex((arg) => /^-(exec|ok)(dir)?$/.test(arg))
  if (exec === -1) return false
  const executed = args.slice(exec + 1)
  return DELETE_PROGRAMS.includes(programName(executed[0] ?? '')) ? isOutside : commandDeletesOutside(executed, context)
}

function pathArguments(args) {
  return args
    .filter((_, index) => !POWERSHELL_OPTIONS_WITH_VALUE.includes(args[index - 1]?.toLowerCase()))
    .map((arg) => arg.replace(/^-(literal)?path:/i, ''))
    .filter((arg) => !arg.startsWith('-'))
    .flatMap((arg) => arg.split(','))
    .filter((arg) => arg !== '')
}

function isDeletable(target, context) {
  if (context.tool === 'PowerShell' && /^(env|variable|function|alias):/i.test(target)) return true
  const absolute = resolveTarget(target, context)
  if (!absolute) return false
  const isTemporary = isInside(TEMPORARY_FOLDER, absolute) && absolute !== TEMPORARY_FOLDER
  return isTemporary || isInside(REPOSITORY, absolute) || isInside(EMULATOR_LOCK, absolute)
}

function isInside(folder, target) {
  const relative = path.relative(folder, target)
  return !path.isAbsolute(relative) && !/^\.\.([\\/]|$)/.test(relative)
}

function expand(text, context) {
  return text
    .replace(/^~(?=[\\/]|$)/, () => os.homedir())
    .replace(/\$((?:env:)?\w+)|%(\w+)%/gi, (_, name, windowsName) => variableValue(name ?? `env:${windowsName}`, context))
}

function resolveTarget(target, context) {
  let text = expand(target, context)
  if (context.tool === 'Bash' && process.platform === 'win32') text = text.replace(/^\/tmp(?=\/|$)/, () => os.tmpdir())

  const isOtherProvider = /^[^\\/]{2,}:|::/.test(text)
  const climbsAfterWildcard = /[*?[].*\.\./.test(text)
  if (/[\0$`]/.test(text) || text.startsWith('~') || isOtherProvider || climbsAfterWildcard) return null
  if (!context.cwd && !path.isAbsolute(nativePath(text))) return null
  return realPath(path.resolve(nativePath(context.cwd ?? REPOSITORY), nativePath(text)))
}

function variableValue(name, { tool, cwd, variables }) {
  const key = tool === 'PowerShell' ? name.toLowerCase() : name
  if (variables.has(key)) return variables.get(key)
  if (/^home$/i.test(name)) return os.homedir()
  if (/^pwd$/i.test(name)) return cwd ?? UNKNOWN
  if (/^env:/i.test(name)) return process.env[name.slice(4)] ?? UNKNOWN
  return tool === 'PowerShell' || name === '_' ? UNKNOWN : (process.env[name] ?? UNKNOWN)
}

function programName(word) {
  return word.split(/[\\/]/).pop().toLowerCase().replace(/\.exe$/, '')
}

function positionals(args, optionsWithValue) {
  const lowered = args.map((arg) => arg.toLowerCase())
  return lowered.filter((arg, index) => !arg.startsWith('-') && !optionsWithValue.includes(lowered[index - 1]))
}

function splitCommands(script, tool) {
  const escape = tool === 'PowerShell' ? '`' : '\\'
  const commands = [[]]
  let word = null

  const endWord = () => {
    if (word !== null) commands.at(-1).push(word)
    word = null
  }

  for (let index = 0; index < script.length; index++) {
    const char = script[index]
    const closing = `"'`.includes(char) ? closingQuote(script, index, escape) : -1

    if (char === escape) {
      index++
      const isLineContinuation = /[\r\n]/.test(script[index] ?? '')
      if (isLineContinuation && script.startsWith('\r\n', index)) index++
      if (!isLineContinuation) word = (word ?? '') + (script[index] ?? '')
    } else if (closing !== -1) {
      word = (word ?? '') + script.slice(index + 1, closing)
      index = closing
    } else if (char === '#' && word === null) {
      const lineEnd = script.indexOf('\n', index)
      index = lineEnd === -1 ? script.length : lineEnd - 1
    } else if (/[;&|\n(){}]/.test(char)) {
      endWord()
      commands.push([])
    } else if (/[\s<>]/.test(char)) {
      endWord()
    } else {
      word = (word ?? '') + char
    }
  }
  endWord()
  return commands
}

function closingQuote(script, start, escape) {
  const quote = script[start]
  for (let index = start + 1; index < script.length; index++) {
    if (quote === '"' && script[index] === escape) index++
    else if (script[index] === quote) return index
  }
  return -1
}

main()
