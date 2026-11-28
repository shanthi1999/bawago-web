import { formatCompactNumber, formatCurrency, formatDate } from './format';

describe('formatCurrency', () => {
  it('formats IDR without decimals using Indonesian grouping', () => {
    expect(formatCurrency(2840500, 'IDR')).toMatch(/Rp\s?2\.840\.500/);
  });

  it('defaults to the configured currency', () => {
    expect(formatCurrency(1500)).toMatch(/Rp\s?1\.500/);
  });

  it('formats USD with two decimals', () => {
    expect(formatCurrency(12.5, 'USD', 'en-US')).toBe('$12.50');
  });
});

describe('formatDate', () => {
  it('uses the default short date format', () => {
    expect(formatDate('2026-03-15T10:00:00Z', undefined, 'en-GB')).toBe('15 Mar 2026');
  });

  it('accepts custom options', () => {
    expect(formatDate(new Date('2026-03-15T10:00:00Z'), { year: 'numeric' }, 'en-GB')).toBe('2026');
  });
});

describe('formatCompactNumber', () => {
  it('abbreviates large numbers', () => {
    expect(formatCompactNumber(1250000, 'en-US')).toBe('1.3M');
    expect(formatCompactNumber(980, 'en-US')).toBe('980');
  });
});
