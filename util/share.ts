import { decode } from '@kunigi/string-compression'

import { CodeType } from '../components/Editor/types'

export function isCodeType(value: unknown): value is CodeType {
  return Object.values(CodeType).some((type) => type === value)
}

export function readSharedCode(codeType: unknown, code: unknown) {
  if (!isCodeType(codeType) || typeof code !== 'string') {
    return undefined
  }
  try {
    const source = JSON.parse(decode(code))
    if (typeof source === 'string') {
      return { codeType, source }
    }
  } catch {
    // Truncated links should fall back to the editor example.
  }
  return undefined
}
