import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from './auth-store';

/** Routes an expired tenant must still reach to pay; PayTR returns with a query string. */
const BILLING_PATHS = ['/billing', '/subscription-result', '/subscription-required'];

export function isBillingPath(url: string): boolean {
  const path = url.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return BILLING_PATHS.includes(path);
}

export const authGuard: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthStore);
  const router = inject(Router);
  const session = await auth.ensureSession();
  if (!session) return router.createUrlTree(['/login']);
  if (!session.emailVerified) return router.createUrlTree(['/verify-email']);
  if (!session.onboardingCompleted && state.url !== '/onboarding')
    return router.createUrlTree(['/onboarding']);
  if (session.membershipStatus === 'expired' && !isBillingPath(state.url))
    return router.createUrlTree(['/subscription-required']);
  return true;
};

export const onboardingGuard: CanActivateFn = async () => {
  const auth = inject(AuthStore);
  const router = inject(Router);
  const session = await auth.ensureSession();
  if (!session) return router.createUrlTree(['/login']);
  if (!session.emailVerified) return router.createUrlTree(['/verify-email']);
  return session.onboardingCompleted ? router.createUrlTree(['/overview']) : true;
};

export const billingGuard: CanActivateFn = async () => {
  const auth = inject(AuthStore);
  const router = inject(Router);
  const session = await auth.ensureSession();
  return session && (session.role === 'owner' || session.role === 'admin')
    ? true
    : router.createUrlTree(['/overview']);
};

export const pendingVerificationGuard: CanActivateFn = async () => {
  const auth = inject(AuthStore);
  const router = inject(Router);
  const session = await auth.ensureSession();
  if (!session) return router.createUrlTree(['/login']);
  return session.emailVerified ? router.createUrlTree(['/overview']) : true;
};
