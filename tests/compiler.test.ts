import assert from 'node:assert/strict'

import test from 'node:test'

import { getDeployableContracts, getTargetEvmVersion } from '../util/compiler'

test('Muir Glacier preserves Istanbul compiler rules until Berlin', () => {
  assert.equal(getTargetEvmVersion('muirGlacier'), 'istanbul')
  assert.equal(getTargetEvmVersion('berlin'), 'berlin')
})

test('compiler output with no contracts does not crash the worker', () => {
  assert.deepEqual(getDeployableContracts({}), [])
  assert.deepEqual(getDeployableContracts({ contracts: {} }), [])
})

test('an interface does not prevent deploying the only concrete contract', () => {
  const I = { evm: { bytecode: { object: '' } }, abi: [] }
  const C = { evm: { bytecode: { object: '6000' } }, abi: [] }
  assert.deepEqual(getDeployableContracts({ contracts: { web: { I } } }), [])
  assert.deepEqual(getDeployableContracts({ contracts: { web: { I, C } } }), [
    { name: 'C', code: '6000', abi: [] },
  ])
})
