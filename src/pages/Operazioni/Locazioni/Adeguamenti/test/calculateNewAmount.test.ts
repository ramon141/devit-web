import { describe, expect, it } from 'vitest'
import { calculateNewAmount } from '@/pages/Operazioni/Locazioni/Adeguamenti/utils/calculateNewAmount'

describe('Locazioni: prévia do novo aluguel', () => {
  it('aplica o percentual e arredonda para centavos', () => {
    expect(calculateNewAmount(900, 3.5)).toBe(931.5)
    expect(calculateNewAmount(1242, 2.55)).toBe(1273.67)
  })
})
