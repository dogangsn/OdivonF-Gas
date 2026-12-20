import { requestActivityInterceptor } from './activity';
import {
  HttpErrorResponse,
  HttpInterceptorFn,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import { EnvironmentProviders, Injectable, inject, makeEnvironmentProviders } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, from, switchMap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { isBillingPath } from '../auth/auth.guard';
import { FirebaseIdentity } from '../auth/firebase-identity';
import { BUILD_INFO } from '../version/build-info';
import { VersionStore } from '../version/version-store';
import { BUILD_ID_HEADER, CLIENT_VERSION_HEADER } from './client-contract';
export const clientVersionInterceptor: HttpInterceptorFn = (req, next) => {
  const versions = inject(VersionStore);
  const identity = inject(FirebaseIdentity);
  const router = inject(Router);
  return from(identity.requestHeaders()).pipe(
    switchMap((identityHeaders) =>
      next(
        req.clone({
          setHeaders: {
            ...identityHeaders,
            [CLIENT_VERSION_HEADER]: BUILD_INFO.version,
            [BUILD_ID_HEADER]: BUILD_INFO.buildId,
          },
        }),
      ),
    ),
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && error.status === 426) versions.requireUpdate();
      // Billing pages must stay open for an expired tenant: a 402 there (e.g. entitlements) is not a reason to leave.
      if (
        error instanceof HttpErrorResponse &&
        error.status === 402 &&
        !isBillingPath(router.url) &&
        !isBillingPath(router.currentNavigation()?.extractedUrl.toString() ?? '')
      ) {
        void router.navigateByUrl('/subscription-required');
      }
      return throwError(() => error);
    }),
  );
};
export function provideOdivonApi(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideHttpClient(withInterceptors([clientVersionInterceptor, requestActivityInterceptor])),
  ]);
}
@Injectable({ providedIn: 'root' })
export class ApiConfig {
  readonly baseUrl = environment.apiBaseUrl;
}
