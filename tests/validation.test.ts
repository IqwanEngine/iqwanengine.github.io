import { describe, expect, it } from 'vitest';
import {
  isValidEmailAddress,
  normalizeEmailAddress,
  sanitizeSingleLineText,
} from '@/lib/validation';
import { formatDecimal, formatUtcPlus8Label } from '@/lib/formatters';

describe('Foundation validation and formatting utilities', () => {
  it('normalizes and validates email addresses accurately', () => {
    expect(normalizeEmailAddress('  Reviewer@Example.COM ')).toBe('reviewer@example.com');
    expect(isValidEmailAddress('reviewer@example.com')).toBe(true);
    expect(isValidEmailAddress('invalid-email')).toBe(false);
    expect(isValidEmailAddress('')).toBe(false);
  });

  it('sanitizes and bounds single-line text input', () => {
    expect(sanitizeSingleLineText('  Hairul   Iqwan  ')).toBe('Hairul Iqwan');
    expect(sanitizeSingleLineText('A'.repeat(200), 50)).toHaveLength(50);
  });

  it('formats decimal telemetry values deterministically', () => {
    expect(formatDecimal(14.2, 2)).toBe('14.20');
    expect(formatDecimal(Number.NaN, 2)).toBe('0.00');
    expect(formatUtcPlus8Label()).toBe('MY / UTC+8');
  });
});
