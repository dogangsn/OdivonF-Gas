import { HttpInterceptorFn } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';

/** Requests in flight to MainAPI; drives the thin progress bar at the top of the app. */
@Injectable({ providedIn: 'root' })
export class RequestActivity {
  private readonly pending = signal(0);
  readonly busy = computed(() => this.pending() > 0);
  start(): void {
    this.pending.update((count) => count + 1);
  }
  end(): void {
    this.pending.update((count) => Math.max(0, count - 1));
  }
}

export const requestActivityInterceptor: HttpInterceptorFn = (request, next) => {
  const activity = inject(RequestActivity);
  activity.start();
  return next(request).pipe(finalize(() => activity.end()));
};
