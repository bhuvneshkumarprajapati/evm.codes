import assert from 'node:assert/strict'

import test from 'node:test'

import { referenceHref } from '../util/browser'

test('opcode and precompile links preserve the fork and anchor separately', () => {
  for (const precompiled of [false, true]) {
    const id = precompiled ? '0x01' : '55'
    const link = new URL(
      referenceHref(precompiled, id, 'berlin'),
      'https://example.org',
    )
    assert.equal(link.pathname, precompiled ? '/precompiled' : '/')
    assert.equal(link.searchParams.get('fork'), 'berlin')
    assert.equal(link.hash, '#' + id)
  }
})

test('links omit a missing fork', () => {
  assert.equal(referenceHref(false, '00'), '/#00')
})
