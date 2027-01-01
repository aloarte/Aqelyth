import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import { readLockPid, removeLockOf } from './emulator-lock.mjs'

const OWN_PID = 1234
let folder
let lock

beforeEach(() => {
  folder = fs.mkdtempSync(path.join(os.tmpdir(), 'aqelyth-lock-test-'))
  lock = path.join(folder, 'hardware-qemu.ini.lock')
})

afterEach(() => fs.rmSync(folder, { recursive: true }))

function createLock(content) {
  fs.mkdirSync(lock)
  fs.writeFileSync(path.join(lock, 'pid'), content)
}

test('GIVEN a lock with the number of the emulator WHEN it is removed THEN only the lock disappears', () => {
  createLock(`${OWN_PID}`)
  fs.writeFileSync(path.join(folder, 'config.ini'), '')
  removeLockOf(OWN_PID, lock)
  assert.deepEqual(fs.readdirSync(folder), ['config.ini'])
})

for (const content of ['5678', '12345', '', 'unknown']) {
  test(`GIVEN a lock that contains "${content}" WHEN it is removed THEN it stays`, () => {
    createLock(content)
    removeLockOf(OWN_PID, lock)
    assert.equal(fs.readFileSync(path.join(lock, 'pid'), 'utf8'), content)
  })
}

test('GIVEN that the number of the emulator is unknown WHEN the lock is removed THEN it stays', () => {
  createLock('')
  removeLockOf(undefined, lock)
  assert.ok(fs.existsSync(path.join(lock, 'pid')))
})

test('GIVEN a lock with unexpected content WHEN it is removed THEN all of it stays', () => {
  createLock(`${OWN_PID}`)
  fs.writeFileSync(path.join(lock, 'other.txt'), '')
  removeLockOf(OWN_PID, lock)
  assert.deepEqual(fs.readdirSync(lock), ['other.txt', 'pid'])
})

test('GIVEN a lock that links to another folder WHEN it is removed THEN that folder keeps its content', () => {
  const other = path.join(folder, 'other')
  fs.mkdirSync(other)
  fs.writeFileSync(path.join(other, 'pid'), `${OWN_PID}`)
  fs.symlinkSync(other, lock, 'junction')
  removeLockOf(OWN_PID, lock)
  assert.ok(fs.existsSync(path.join(other, 'pid')))
})

test('GIVEN no lock WHEN it is read and removed THEN nothing happens', () => {
  assert.equal(readLockPid(lock), undefined)
  removeLockOf(OWN_PID, lock)
  assert.deepEqual(fs.readdirSync(folder), [])
})
