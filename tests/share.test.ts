import assert from 'node:assert/strict'

import { encode } from '@kunigi/string-compression'
import test from 'node:test'

import { readSharedCode } from '../util/share'

test('shared code preserves quotes, newlines and Unicode', () => {
  const source = 'PUSH1 1\n// "example" + & 文'
  const code = encode(JSON.stringify(source))
  assert.deepEqual(readSharedCode('Mnemonic', code), {
    codeType: 'Mnemonic',
    source,
  })
})

test('invalid links cannot replace the editor with non-string code', () => {
  const code = encode(JSON.stringify('00'))
  assert.equal(readSharedCode('unknown', code), undefined)
  assert.equal(readSharedCode('Bytecode', [code]), undefined)
  assert.equal(readSharedCode('Bytecode', 'garbled'), undefined)
  assert.equal(readSharedCode('Bytecode', encode('{}')), undefined)
})
