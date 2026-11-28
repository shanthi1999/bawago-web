import { findCountry, GLOBAL_COUNTRY_ID } from '../data/countries';
import { describeDigits, maskPhone, toE164, validatePhone } from './phone';

const india = findCountry('IN');
const indonesia = findCountry('ID');
const global = findCountry(GLOBAL_COUNTRY_ID);

describe('validatePhone', () => {
  it('requires a number', () => {
    expect(validatePhone(india, '')).toBe('required');
    expect(validatePhone(india, 'abc')).toBe('required');
  });

  it('enforces the digit range of the selected country', () => {
    expect(validatePhone(india, '98765')).toBe('invalid');
    expect(validatePhone(india, '9876543210')).toBeNull();
    expect(validatePhone(india, '98765432101')).toBe('invalid');
    expect(validatePhone(indonesia, '81234567')).toBe('invalid');
    expect(validatePhone(indonesia, '812345678901')).toBeNull();
  });

  it('ignores the local trunk prefix when a country code is used', () => {
    expect(validatePhone(indonesia, '0812345678')).toBeNull();
    expect(toE164(indonesia, '0812345678')).toBe('+62812345678');
  });

  it('keeps every digit when no country code is used', () => {
    expect(toE164(global, '0123456789')).toBe('0123456789');
    expect(validatePhone(global, '0123456789')).toBeNull();
  });
});

describe('phone formatting', () => {
  it('builds an E.164 style number', () => {
    expect(toE164(india, '98765 43210')).toBe('+919876543210');
  });

  it('masks all but the last three digits', () => {
    expect(maskPhone(india, '9876543210')).toBe('+91 •••••••210');
    expect(maskPhone(global, '0123456789')).toBe('•••••••789');
  });

  it('describes the accepted length', () => {
    expect(describeDigits(india)).toBe('10');
    expect(describeDigits(indonesia)).toBe('9–12');
  });
});
