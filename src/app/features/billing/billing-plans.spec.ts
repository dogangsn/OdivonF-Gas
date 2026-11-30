import {
  normalizePhone,
  recommendedPlanId,
  validIdentityNumber,
  yearlySaving,
} from './billing-plans';

describe('billing plans', () => {
  it('computes the yearly saving from MainAPI prices', () => {
    expect(yearlySaving(2990, 29900)).toEqual({ amount: 5980, percent: 17 });
    expect(yearlySaving(1000, 12000)).toBeNull();
    expect(yearlySaving(null, 1000)).toBeNull();
  });
  it('recommends pro when it is sold', () => {
    expect(recommendedPlanId(['starter', 'pro', 'enterprise'])).toBe('pro');
    expect(recommendedPlanId(['a', 'b', 'c'])).toBe('b');
  });
  it('checks the T.C. kimlik no checksum', () => {
    expect(validIdentityNumber('10000000146')).toBe(true);
    expect(validIdentityNumber('10000000147')).toBe(false);
    expect(validIdentityNumber('01234567890')).toBe(false);
  });
  it('normalizes Turkish mobile numbers', () => {
    expect(normalizePhone('+90 555 111 22 33')).toBe('05551112233');
    expect(normalizePhone('555 111 22 33')).toBe('05551112233');
    expect(normalizePhone('0555-111-2233')).toBe('05551112233');
  });
});
