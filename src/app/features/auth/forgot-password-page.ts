import { Component, inject, signal } from '@angular/core';
import { email, FormField, form, required, submit } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { AuthStore } from '../../core/auth/auth-store';
import { I18nStore, TranslatePipe } from '../../core/i18n/i18n';
import { AuthShell } from './auth-shell';

@Component({
  selector: 'app-forgot-password-page',
  imports: [FormField, RouterLink, TranslatePipe, AuthShell],
  template: `
    <app-auth-shell>
      <section
        class="w-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xl shadow-indigo-950/10 sm:p-9 dark:border-slate-800 dark:bg-slate-900"
        aria-labelledby="reset-title"
      >
        <a
          routerLink="/login"
          class="mb-7 inline-flex items-center gap-2 text-sm font-bold text-indigo-600"
          ><span class="material-symbols-rounded directional-icon">arrow_back</span
          >{{ 'auth.reset.back' | t }}</a
        >
        <span
          class="grid size-12 place-items-center rounded-2xl bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
          ><span class="material-symbols-rounded">lock_reset</span></span
        >
        <h1 id="reset-title" class="mb-2 mt-5 text-2xl font-black">{{ 'auth.reset.title' | t }}</h1>
        <p class="mb-6 text-sm leading-6 text-slate-500">
          {{ 'auth.reset.desc' | t }}
        </p>
        @if (sent()) {
          <div
            role="status"
            class="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            {{ 'auth.reset.sent' | t }}
          </div>
        } @else {
          <form class="space-y-4" (submit)="send($event)">
            <label class="block"
              ><span class="mb-1.5 block text-xs font-bold">{{ 'auth.email' | t }}</span
              ><input
                class="odv-input"
                type="email"
                autocomplete="email"
                [placeholder]="'auth.emailPlaceholder' | t"
                [formField]="resetForm.email"
            /></label>
            @if (error()) {
              <div
                role="alert"
                class="rounded-xl bg-rose-50 p-3 text-xs font-semibold text-rose-700"
              >
                {{ error() }}
              </div>
            }
            <button class="odv-btn-primary w-full" type="submit" [disabled]="busy()">
              {{ (busy() ? 'auth.reset.sending' : 'auth.reset.submit') | t }}
            </button>
          </form>
        }
      </section>
    </app-auth-shell>
  `,
})
export class ForgotPasswordPage {
  readonly model = signal({ email: '' });
  readonly resetForm = form(this.model, (p) => {
    required(p.email);
    email(p.email);
  });
  readonly busy = signal(false);
  readonly sent = signal(false);
  readonly error = signal('');
  private readonly auth = inject(AuthStore);
  private readonly i18n = inject(I18nStore);
  send(event: Event): void {
    event.preventDefault();
    submit(this.resetForm, async () => {
      this.busy.set(true);
      this.error.set('');
      try {
        await this.auth.resetPassword(this.model().email);
        this.sent.set(true);
      } catch {
        this.error.set(this.i18n.t('auth.reset.error'));
      } finally {
        this.busy.set(false);
      }
    });
  }
}
