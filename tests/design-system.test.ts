import { describe, expect, it } from 'vitest';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/cn';

describe('Design System utilities', () => {
  it('merges conditional class names cleanly', () => {
    expect(cn('base', false, null, undefined, 'active')).toBe('base active');
  });

  it('builds button variant classes with gold primary and focus ring', () => {
    const primary = buttonVariants({ variant: 'primary', size: 'lg' });
    expect(primary).toContain('--accent-gold');
    expect(primary).toContain('--focus-ring');
    expect(primary).toContain('h-11');

    const secondary = buttonVariants({ variant: 'secondary', size: 'sm' });
    expect(secondary).toContain('--border-active');
    expect(secondary).toContain('h-8');
  });
});
