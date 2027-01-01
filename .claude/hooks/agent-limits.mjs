import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const REPOSITORY = realPath(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'))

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
    paths: [/^docs\/features\/(.+\/)?(design|report)\.md$/, /^e2e\/./],
    summary: 'design.md and report.md files under docs/features/, and e2e/',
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
      return checkCommand(agent, input.tool_name, requiredText(toolInput, 'command'))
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

function checkCommand(agent, tool, command) {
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
  const nested = tool === 'PowerShell' ? /\$?\(([^()]*)\)/ : /\$\(([^()]*)\)|(?<!\\)`([^`]*)`/
  const match = nested.exec(script)
  if (match) {
    const outer = script.slice(0, match.index) + '_' + script.slice(match.index + match[0].length)
    return scriptPublishes(match[1] ?? match[2], tool) || scriptPublishes(outer, tool)
  }
  return splitCommands(script, tool).some((words) => commandPublishes(words, tool))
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
