import assert from 'node:assert/strict'

import { Chain, Common } from '@ethereumjs/common'
import test from 'node:test'

import { calculateDynamicFee, calculateDynamicRefund } from '../util/gas'

const sstore = {
  opcodeOrAddress: '55',
  name: 'SSTORE',
  input: '',
  output: '',
  description: '',
  minimumFee: 0,
}

for (const hardfork of ['berlin', 'london']) {
  const common = new Common({ chain: Chain.Mainnet, hardfork })
  test(`${hardfork} treats a previously modified slot as warm for charges and refunds`, () => {
    const inputs = {
      currentValue: '2',
      originalValue: '1',
      newValue: '1',
      cold: '1',
    }
    assert.equal(calculateDynamicFee(sstore, common, inputs), '100')
    assert.equal(calculateDynamicRefund(sstore, common, inputs), '2800')
    assert.equal(inputs.cold, '1')
  })

  test(`${hardfork} still charges cold access on an unchanged slot`, () => {
    const inputs = {
      currentValue: '1',
      originalValue: '1',
      newValue: '2',
      cold: '1',
    }
    assert.equal(calculateDynamicFee(sstore, common, inputs), '5000')
  })
}
