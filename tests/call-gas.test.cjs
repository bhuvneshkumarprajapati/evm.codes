const assert = require('node:assert/strict')
const fs = require('node:fs')
const { test } = require('node:test')
const ts = require('typescript')

// Load the same TypeScript helper used by the editor without adding a test runner.
require.extensions['.ts'] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  })
  module._compile(outputText, filename)
}
const { Common, Mainnet } = require('@ethereumjs/common')
const { createEVM } = require('@ethereumjs/evm')
const { calculateOpcodeDynamicFee } = require('../util/gas.ts')

test('CALL memory expansion ignores offsets of empty buffers', async () => {
  const common = new Common({ chain: Mainnet, hardfork: 'berlin' })
  await createEVM({ common })

  for (const opcodeOrAddress of ['f1', 'f2', 'f4', 'fa']) {
    const cost = (argsOffset, argsSize, retOffset, retSize) =>
      calculateOpcodeDynamicFee({ opcodeOrAddress, staticFee: 0 }, common, {
        argsOffset,
        argsSize,
        retOffset,
        retSize,
        memorySize: '0',
        executionCost: '0',
        value: '0',
        empty: '0',
        cold: '0',
      })

    assert.equal(cost('4096', '0', '0', '32'), '103', opcodeOrAddress)
    assert.equal(cost('0', '33', '4096', '0'), '106', opcodeOrAddress)
    assert.equal(cost('4096', '0', '8192', '0'), '100', opcodeOrAddress)
    assert.equal(cost('0', '32', '32', '1'), '106', opcodeOrAddress)
  }
})
