import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const HOOKS = path.dirname(fileURLToPath(import.meta.url))
const HOOK = path.join(HOOKS, 'agent-limits.mjs')
const REPOSITORY = path.resolve(HOOKS, '..', '..')
const OUTSIDE = path.resolve(REPOSITORY, '..', 'another-project')
const STORY = 'docs/features/design-system/ds-01-atoms'
const POSIX_REPOSITORY = REPOSITORY.replaceAll('\\', '/').replace(/^([A-Za-z]):/, (_, drive) => `/${drive.toLowerCase()}`)

const inRepository = (file) => path.join(REPOSITORY, file)

function runRaw(stdin) {
  const { status, stdout, stderr } = spawnSync(process.execPath, [HOOK], { input: stdin, encoding: 'utf8' })
  assert.equal(status, 0, stderr)
  return stdout === '' ? { decision: 'allow', reason: '' } : parseOutput(stdout)
}

function parseOutput(stdout) {
  const { hookEventName, permissionDecision, permissionDecisionReason } = JSON.parse(stdout).hookSpecificOutput
  assert.equal(hookEventName, 'PreToolUse')
  return { decision: permissionDecision, reason: permissionDecisionReason }
}

function run(agent, tool, toolInput) {
  return runRaw(JSON.stringify({ agent_type: agent, cwd: REPOSITORY, tool_name: tool, tool_input: toolInput }))
}

function check(expected, agent, tool, toolInput, rule = '') {
  const label = agent ?? 'main session without agent_type'
  test(`${expected}: ${label} ${tool} ${JSON.stringify(toolInput)}`, () => {
    const { decision, reason } = run(agent, tool, toolInput)
    assert.equal(decision, expected, reason)
    assert.ok(reason.includes(rule), reason)
  })
}

const FORBIDDEN_COMMANDS = [
  'git commit -m "x"',
  'git push',
  'git merge develop',
  'git -C some/path commit',
  'git -C "a path" -c user.name=x --no-pager push origin main',
  'git --git-dir=.git --work-tree . merge x',
  'git add . && git commit -m x',
  'git status; git push',
  'cd docs\ngit push',
  'git push>log.txt',
  '(cd docs && git commit)',
  'if true; then git push; fi',
  'GIT_AUTHOR_NAME=x git commit',
  'git.exe push',
  '"C:/Program Files/Git/bin/git.exe" push',
  'git "commit"',
  'bash -c "git push"',
  'powershell -Command "git push"',
  `bash -c "bash -c 'git push'"`,
  'echo "$(git push)"',
  'gh pr create --title x',
  'gh -R owner/repo pr merge 1',
  'gh pr --repo owner/repo create',
]

const HARMLESS_COMMANDS = [
  'git status',
  'git log --grep=commit',
  'git log --grep commit',
  'git log --grep "git commit"',
  'git merge-base main develop',
  'git stash push',
  'git diff commit.txt',
  'echo "do not git push here"',
  'grep -rn "gh pr create" docs',
  'gh pr view 1',
  './gradlew build',
  `echo ${'bash '.repeat(200)}`,
  '# git push',
]

const EMULATOR = 'node .claude/skills/run-emulator/scripts/emulator.mjs'
const EMULATOR_COMMANDS = [
  'start',
  'install',
  'open',
  'close',
  'app-list',
  'screenshot greeting-es-2',
  'language en',
  'language es',
  'theme light',
  'theme dark',
  'rotation portrait',
  'rotation landscape',
  'font normal',
  'font largest',
  'reset',
  'stop',
].map((subcommand) => `${EMULATOR} ${subcommand}`)

const BLOCKED_FOR_PRODUCT = [
  'ls docs',
  'adb devices',
  './gradlew installDebug',
  '.\\gradlew.bat installDebug',
  'node -e "1"',
  'node other.mjs start',
  'node ./.claude/skills/run-emulator/scripts/emulator.mjs start',
  'node .claude/skills/run-emulator/scripts/../scripts/emulator.mjs start',
  'node .claude\\skills\\run-emulator\\scripts\\emulator.mjs start',
  `node ${inRepository('.claude/skills/run-emulator/scripts/emulator.mjs')} start`,
  'node .claude/skills/run-emulator/scripts/emulatorXmjs start',
  'node --inspect .claude/skills/run-emulator/scripts/emulator.mjs start',
  'node .claude/skills/run-emulator/scripts/emulator.test.mjs',
  EMULATOR,
  `${EMULATOR} unknown`,
  `${EMULATOR} START`,
  `${EMULATOR} start extra`,
  `${EMULATOR}  start`,
  `${EMULATOR} start `,
  ` ${EMULATOR} start`,
  `${EMULATOR} language fr`,
  `${EMULATOR} screenshot`,
  `${EMULATOR} screenshot ../greeting`,
  `${EMULATOR} screenshot greeting.png`,
  `${EMULATOR} screenshot --help`,
  `${EMULATOR} screenshot $(cat app/x.kt)`,
  `${EMULATOR} screenshot \`cat app/x.kt\``,
  `${EMULATOR} screenshot $HOME`,
  `${EMULATOR} start; cat app/x.kt`,
  `${EMULATOR} start && cat app/x.kt`,
  `${EMULATOR} start || cat app/x.kt`,
  `${EMULATOR} start | cat`,
  `${EMULATOR} start &`,
  `${EMULATOR} start > app/x.kt`,
  `${EMULATOR} start < app/x.kt`,
  `${EMULATOR} start\n`,
  `${EMULATOR} start\ncat app/x.kt`,
  `${EMULATOR} start\r\ncat app/x.kt`,
  `${EMULATOR} start # comment`,
  `cat app/x.kt\n${EMULATOR} start`,
  `cd app && ${EMULATOR} start`,
  `LOCALAPPDATA=x ${EMULATOR} start`,
  `bash -c "${EMULATOR} start"`,
]

for (const tool of ['Bash', 'PowerShell']) {
  for (const command of FORBIDDEN_COMMANDS) check('deny', 'android-dev', tool, { command }, 'Git limit')
  for (const command of HARMLESS_COMMANDS) check('allow', 'android-dev', tool, { command })
  for (const agent of ['po', 'product', undefined, 'Explore']) check('deny', agent, tool, { command: 'git push' }, 'Git limit')
  for (const command of EMULATOR_COMMANDS) check('allow', 'product', tool, { command })
  for (const command of BLOCKED_FOR_PRODUCT) check('deny', 'product', tool, { command }, 'Shell limit for product')
}

check('deny', 'android-dev', 'Bash', { command: 'git -C $(pwd) commit' }, 'Git limit')
check('deny', 'android-dev', 'Bash', { command: 'git \\\n  push' }, 'Git limit')
check('deny', 'android-dev', 'Bash', { command: "# don't stop\ngit commit -m 'x'" }, 'Git limit')
check('deny', 'android-dev', 'Bash', { command: "cat > a <<'EOF'\ndon't\nEOF\ngit commit -m 'x'" }, 'Git limit')
check('deny', 'android-dev', 'PowerShell', { command: 'git -C (Get-Location) push' }, 'Git limit')
check('deny', 'android-dev', 'PowerShell', { command: '& "C:\\Program Files\\Git\\bin\\git.exe" push' }, 'Git limit')
check('deny', 'android-dev', 'PowerShell', { command: 'git `\r\n  push' }, 'Git limit')
check('deny', 'android-dev', 'PowerShell', { command: "$text = @'\ndon't\n'@\ngit commit -m 'x'" }, 'Git limit')

const CODE_FILES = [
  'app/src/Main.kt',
  'core/designsystem/Theme.kt',
  'core/ui/preview.png',
  'feature/home/ui/Home.kt',
  'catalog/build.gradle.kts',
  'build-logic/x.kt',
  'gradle/libs.versions.toml',
  'site/index.html',
  'build.gradle.kts',
  'settings.gradle.kts',
  'gradle.properties',
  'gradlew.bat',
]
for (const file of CODE_FILES) check('deny', 'product', 'Read', { file_path: inRepository(file) }, 'Read limit')

for (const file of ['CLAUDE.md', 'docs/vision.md', 'e2e/flow.yaml', 'core/designsystem/build/roborazzi/Button.png']) {
  check('allow', 'product', 'Read', { file_path: inRepository(file) })
}

for (const search of [
  {},
  { path: '.' },
  { path: REPOSITORY },
  { path: path.dirname(REPOSITORY) },
  { path: path.parse(REPOSITORY).root },
  { path: 'app' },
  { path: 'docs/../core' },
  { path: 'core/designsystem' },
  { glob: 'docs/**' },
]) {
  check('deny', 'product', 'Grep', { pattern: 'x', ...search }, 'docs/ or e2e/')
}
for (const search of [{ path: 'docs' }, { path: inRepository('e2e') }, { path: OUTSIDE }]) {
  check('allow', 'product', 'Grep', { pattern: 'x', ...search })
}

for (const glob of [
  { pattern: '**/*.md' },
  { pattern: 'Main.kt' },
  { pattern: 'app/**' },
  { pattern: '{docs,app}/**' },
  { pattern: '!docs/**' },
  { pattern: 'docs/*/../../app/**' },
  { pattern: '../app/**', path: 'docs' },
  { pattern: `${REPOSITORY}/app/**`, path: 'docs' },
  { pattern: 'core/designsystem/**' },
  { pattern: 'core/designsystem/**/*.{png,kt}' },
  { pattern: '!*.png', path: 'core/designsystem' },
  { pattern: 'core/**/*.png' },
  { pattern: '*.gradle.kts', path: REPOSITORY },
]) {
  check('deny', 'product', 'Glob', glob, 'Read limit')
}
for (const glob of [
  { pattern: 'docs/**/*.md' },
  { pattern: '**/*.md', path: 'docs' },
  { pattern: '**/*.png', path: 'core/designsystem' },
  { pattern: 'core/designsystem/**/*.{png,webp}' },
  { pattern: '**/*', path: OUTSIDE },
]) {
  check('allow', 'product', 'Glob', glob)
}

for (const agent of ['po', 'android-dev']) {
  check('allow', agent, 'Read', { file_path: inRepository('app/src/Main.kt') })
  check('allow', agent, 'Grep', { pattern: 'x' })
  check('allow', agent, 'Glob', { pattern: '**/*.kt' })
}

const PO_FILES = [
  'docs/vision.md',
  'docs/roadmap.md',
  'docs/decisions/001.md',
  'docs/designsystem/colors.md',
  `${STORY}/spec.md`,
  'site/index.html',
  'README.md',
  '.gitignore',
]
const PRODUCT_FILES = [`${STORY}/design.md`, `${STORY}/report.md`, 'e2e/flow.yaml']
const ANDROID_FILES = [
  `${STORY}/plan.md`,
  'app/src/Main.kt',
  'core/ui/x.kt',
  'feature/home/ui/x.kt',
  'catalog/x.kt',
  'build-logic/x.kt',
  'gradle/libs.versions.toml',
  'build.gradle.kts',
  'settings.gradle.kts',
  'gradle.properties',
  'gradlew',
  'config/detekt/detekt.yml',
  'detekt.yml',
  '.github/workflows/pages.yml',
]
const OWNERS = [
  ['po', PO_FILES],
  ['product', PRODUCT_FILES],
  ['android-dev', ANDROID_FILES],
]
for (const [agent, ownFiles] of OWNERS) {
  for (const [owner, files] of OWNERS) {
    for (const file of files) {
      check(agent === owner ? 'allow' : 'deny', agent, 'Write', { file_path: inRepository(file) })
    }
  }
  check('allow', agent, 'Edit', { file_path: inRepository(ownFiles[0]) })
  check('deny', agent, 'Edit', { file_path: inRepository('other.txt') }, `Write limit for ${agent}`)
  check('allow', agent, 'Write', { file_path: path.join(OUTSIDE, 'app/x.kt') })
}

for (const file of ['CLAUDE.md', '.claude/settings.json', '.claude/agents/po.md']) {
  for (const agent of ['po', 'android-dev']) check('ask', agent, 'Edit', { file_path: inRepository(file) }, 'Harness limit')
  check('deny', 'product', 'Edit', { file_path: inRepository(file) }, 'Write limit')
}

check('deny', undefined, 'Write', { file_path: inRepository('app/x.kt') }, 'Write limit for po')
check('allow', undefined, 'Write', { file_path: inRepository('docs/vision.md') })

const PATH_VARIANTS = [
  'app/x.kt',
  './docs/../app/x.kt',
  `${REPOSITORY}/docs/../app/x.kt`,
  `${REPOSITORY.toUpperCase()}/APP/x.kt`,
  REPOSITORY.replaceAll('\\', '/') + '/app/x.kt',
  `${POSIX_REPOSITORY}/app/x.kt`,
  `\\\\?\\${REPOSITORY}\\app\\x.kt`,
]
for (const file_path of PATH_VARIANTS) {
  check('deny', 'product', 'Read', { file_path }, 'Read limit')
  check('deny', 'po', 'Write', { file_path }, 'Write limit')
  check('allow', 'android-dev', 'Write', { file_path })
}
check('allow', 'product', 'Read', { file_path: inRepository('application/x.kt') })
check('allow', 'po', 'Write', { file_path: `${REPOSITORY}-copy/app/x.kt` })

const MALFORMED = {
  'empty input': '',
  'broken JSON': '{"tool_name": "Bash"',
  'null': 'null',
  'no tool_name': '{"tool_input": {"command": "ls"}}',
  'no tool_input': '{"tool_name": "Bash"}',
  'command of another type': '{"tool_name": "Bash", "tool_input": {"command": 1}}',
  'no file_path': '{"tool_name": "Write", "tool_input": {}}',
  'path of another type': '{"agent_type": "product", "tool_name": "Grep", "tool_input": {"path": 1}}',
  'subagent without agent_type': '{"agent_id": "1", "tool_name": "Bash", "tool_input": {"command": "ls"}}',
}
for (const [name, stdin] of Object.entries(MALFORMED)) {
  test(`deny: malformed input, ${name}`, () => {
    const { decision, reason } = runRaw(stdin)
    assert.equal(decision, 'deny')
    assert.match(reason, /^Hook failure/)
  })
}
