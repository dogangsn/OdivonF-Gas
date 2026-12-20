import { isBillingPath } from './auth.guard';

describe('isBillingPath', () => {
  it('keeps billing routes open, including the PayTR return with a query string', () => {
    expect(isBillingPath('/billing')).toBe(true);
    expect(isBillingPath('/subscription-required')).toBe(true);
    expect(isBillingPath('/subscription-result?paymentSession=abc&payment=pending')).toBe(true);
    expect(isBillingPath('/billing/')).toBe(true);
  });
  it('does not treat product pages as billing', () => {
    expect(isBillingPath('/overview')).toBe(false);
    expect(isBillingPath('/equipment?billing=1')).toBe(false);
  });
});
