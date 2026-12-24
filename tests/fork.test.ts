import assert from 'node:assert/strict'

import { Chain, Common } from '@ethereumjs/common'
import test from 'node:test'

import { findMatchingForkName } from '../util/gas'

const forks = new Common({ chain: Chain.Mainnet }).hardforks()
const match = (name: string, available: string[]) =>
  findMatchingForkName(
    forks,
    available,
    forks.find((fork) => fork.name === name),
  )

test('same-block rules follow hardfork order regardless of document order', () => {
  const choices = ['constantinople', 'petersburg']
  assert.equal(
    match('constantinople', [...choices].reverse()),
    'constantinople',
  )
  assert.equal(match('constantinople', ['petersburg']), undefined)
  assert.equal(match('petersburg', choices), 'petersburg')
  assert.equal(match('istanbul', choices), 'petersburg')
})

test('block zero and missing selections are distinct', () => {
  assert.equal(match('chainstart', ['chainstart']), 'chainstart')
  assert.equal(match('unknown', ['chainstart']), undefined)
  assert.equal(match('berlin', ['london', 'unknown']), undefined)
})
