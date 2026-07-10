//工具函数测试
import { describe, expect, it } from 'vitest'
import { formatCurrency } from './format'

describe('formatcurrency', () => {
  it('formats number as CNY currency', () => {
    expect(formatCurrency(12)).toBe('¥12.00')
  })
})
