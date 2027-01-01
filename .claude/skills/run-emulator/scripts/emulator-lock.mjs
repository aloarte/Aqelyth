import fs from 'node:fs'
import path from 'node:path'

const PID_FILE = 'pid'

export function readLockPid(lock) {
  try {
    return Number(fs.readFileSync(path.join(lock, PID_FILE), 'utf8').trim())
  } catch {
    return undefined
  }
}

export function removeLockOf(pid, lock) {
  const isOwnLock = pid && readLockPid(lock) === pid && fs.lstatSync(lock).isDirectory()
  const hasOnlyThePid = isOwnLock && fs.readdirSync(lock).length === 1
  if (!hasOnlyThePid) return
  fs.unlinkSync(path.join(lock, PID_FILE))
  fs.rmdirSync(lock)
}
