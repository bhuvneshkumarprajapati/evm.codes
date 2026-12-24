import assert from 'node:assert/strict'
import test from 'node:test'

import { Chain, Common } from '@ethereumjs/common'

import { calculateOpcodeDynamicFee } from '../util/gas'

const common = new Common({ chain: Chain.Mainnet, hardfork: 'berlin' })

for (const opcodeOrAddress of ['f1', 'f2', 'f4', 'fa']) {
  test(`${opcodeOrAddress} expands memory only for nonempty ranges`, () => {
    const cost = (
      argsOffset: number,
      argsSize: number,
      retOffset: number,
      retSize: number,
      memorySize = 0,
    ) =>
      calculateOpcodeDynamicFee(
        {
          opcodeOrAddress,
          name: undefined,
          description: '',
          input: '',
          output: '',
          minimumFee: 0,
        },
        common,
        {
          argsOffset,
          argsSize,
          retOffset,
          retSize,
          memorySize,
          executionCost: '0',
        },
      )

    const base = Number(cost(0, 0, 0, 0))
    assert.equal(cost(4096, 0, 0, 32), String(base + 3))
    assert.equal(cost(0, 33, 4096, 0), String(base + 6))
    assert.equal(cost(4096, 0, 8192, 0), String(base))
    assert.equal(cost(32, 32, 64, 1, 32), String(base + 6))
  })
}
