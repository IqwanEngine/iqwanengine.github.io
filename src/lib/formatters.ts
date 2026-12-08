export function formatDecimal(value: number, fractionDigits = 2): string {
  if (!Number.isFinite(value)) {
    return '0.00';
  }
  return value.toFixed(fractionDigits);
}

export function formatUtcPlus8Label(): string {
  return 'MY / UTC+8';
}
