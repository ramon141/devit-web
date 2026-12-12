// Mesmo arredondamento aplicado pela API
export function calculateNewAmount(oldAmount: number, indexPercent: number) {
  return Math.round(oldAmount * (1 + indexPercent / 100) * 100) / 100
}
