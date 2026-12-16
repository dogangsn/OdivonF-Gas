import { Component, inject, signal } from '@angular/core';
import { email, FormField, form, minLength, required, submit } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../core/auth/auth-store';
import { I18nStore, TranslatePipe } from '../../core/i18n/i18n';
import { AuthShell } from './auth-shell';
import { pendingPartner, setPartnerCodeFromForm } from '../../core/partner/partner-code';

/** Firebase Auth's own floor; there are no other password rules. */
export const MIN_PASSWORD_LENGTH = 6;

@Component({
  selector: 'app-auth-page',
  imports: [FormField, RouterLink, TranslatePipe, AuthShell],
  template: `
    <app-auth-shell>
      <div class="mb-8">
        <h2 class="m-0 text-3xl font-black tracking-tight">
          {{ (isRegister ? 'auth.registerTitle' : 'auth.welcomeBack') | t }}
        </h2>
        <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {{ (isRegister ? 'auth.registerDesc' : 'auth.loginDesc') | t }}
        </p>
      </div>
      <form class="space-y-4" (submit)="onSubmit($event)" novalidate>
        @if (isRegister) {
          <label class="block"
            ><span class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">{{
              'auth.fullName' | t
            }}</span>
            <span class="relative block">
              <span
                class="pointer-events-none material-symbols-rounded absolute start-3.5 top-1/2 -translate-y-1/2 !text-[20px] text-slate-400"
                aria-hidden="true"
                >person</span
              ><input
                class="odv-input h-12 ps-11"
                [formField]="authForm.name"
                autocomplete="name"
                [placeholder]="'auth.namePlaceholder' | t"
            /></span>
            @if (authForm.name().touched() && authForm.name().invalid()) {
              <span class="mt-1 block text-xs font-semibold text-rose-600">{{
                'auth.nameRequired' | t
              }}</span>
            }
          </label>
          <label class="block"
            ><span class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">{{
              'auth.company' | t
            }}</span>
            <span class="relative block">
              <span
                class="pointer-events-none material-symbols-rounded absolute start-3.5 top-1/2 -translate-y-1/2 !text-[20px] text-slate-400"
                aria-hidden="true"
                >apartment</span
              ><input
                class="odv-input h-12 ps-11"
                [formField]="authForm.company"
                autocomplete="organization"
                [placeholder]="'auth.companyPlaceholder' | t"
            /></span>
            @if (authForm.company().touched() && authForm.company().invalid()) {
              <span class="mt-1 block text-xs font-semibold text-rose-600">{{
                'auth.companyRequired' | t
              }}</span>
            }
          </label>
        }
        <label class="block"
          ><span class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">{{
            'auth.email' | t
          }}</span>
          <span class="relative block">
            <span
              class="pointer-events-none material-symbols-rounded absolute start-3.5 top-1/2 -translate-y-1/2 !text-[20px] text-slate-400"
              aria-hidden="true"
              >mail</span
            ><input
              class="odv-input h-12 ps-11"
              type="email"
              [formField]="authForm.email"
              autocomplete="email"
              [placeholder]="'auth.emailPlaceholder' | t"
          /></span>
          @if (authForm.email().touched() && authForm.email().invalid()) {
            <span class="mt-1 block text-xs font-semibold text-rose-600">{{
              'auth.emailInvalid' | t
            }}</span>
          }
        </label>
        <label class="block">
          <span class="mb-1.5 flex items-center justify-between gap-3">
            <span class="text-xs font-bold text-slate-700 dark:text-slate-300">{{
              'auth.password' | t
            }}</span>
            @if (!isRegister) {
              <a
                class="text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                routerLink="/forgot-password"
                >{{ 'auth.forgot' | t }}</a
              >
            }
          </span>
          <span class="relative block">
            <span
              class="pointer-events-none material-symbols-rounded absolute start-3.5 top-1/2 -translate-y-1/2 !text-[20px] text-slate-400"
              aria-hidden="true"
              >lock</span
            ><input
              class="odv-input h-12 pe-12 ps-11"
              [type]="showPassword() ? 'text' : 'password'"
              [formField]="authForm.password"
              [autocomplete]="isRegister ? 'new-password' : 'current-password'"
              [placeholder]="'auth.passwordPlaceholder' | t"
            /><button
              class="odv-icon-btn absolute end-1 top-1/2 -translate-y-1/2"
              type="button"
              (click)="showPassword.update((v) => !v)"
              [attr.aria-label]="(showPassword() ? 'auth.hidePassword' : 'auth.showPassword') | t"
            >
              <span class="material-symbols-rounded !text-[20px]">{{
                showPassword() ? 'visibility_off' : 'visibility'
              }}</span>
            </button>
          </span>
          @if (authForm.password().touched() && authForm.password().invalid()) {
            <span class="mt-1 block text-xs font-semibold text-rose-600">{{
              'auth.passwordShort' | t
            }}</span>
          } @else if (isRegister) {
            <span class="mt-1 block text-xs text-slate-400">{{ 'auth.passwordHint' | t }}</span>
          }
        </label>
        @if (isRegister) {
          <label class="block"
            ><span class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
              >{{ 'auth.partnerCode' | t }}
              <span class="font-normal text-slate-400">{{ 'auth.optional' | t }}</span></span
            >
            <span class="relative block">
              <span
                class="pointer-events-none material-symbols-rounded absolute start-3.5 top-1/2 -translate-y-1/2 !text-[20px] text-slate-400"
                aria-hidden="true"
                >handshake</span
              ><input
                class="odv-input h-12 ps-11 uppercase"
                name="partnerCode"
                autocomplete="off"
                maxlength="16"
                placeholder="PK7M2QXA"
                aria-describedby="partner-code-hint"
                [value]="partnerCode()"
                (change)="setPartnerCode($any($event.target).value)"
            /></span>
            <span id="partner-code-hint" class="mt-1 block text-xs text-slate-400">{{
              'auth.partnerCodeHint' | t
            }}</span>
          </label>
          <label
            class="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-5 text-slate-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
          >
            <input
              class="mt-0.5 size-4 shrink-0 accent-indigo-600"
              type="checkbox"
              [checked]="consent()"
              (change)="consent.set($any($event.target).checked)"
            />
            <span
              ><a
                class="font-bold text-indigo-600 dark:text-indigo-400"
                href="/legal/terms"
                target="_blank"
                >{{ 'auth.terms' | t }}</a
              >
              {{ 'auth.consentJoin' | t }}
              <a
                class="font-bold text-indigo-600 dark:text-indigo-400"
                href="/legal/privacy"
                target="_blank"
                >{{ 'auth.privacy' | t }}</a
              >
              {{ 'auth.consentSuffix' | t }}</span
            >
          </label>
        }
        @if (error()) {
          <div
            role="alert"
            class="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300"
          >
            <span class="material-symbols-rounded !text-[18px]" aria-hidden="true">error</span
            >{{ error() }}
          </div>
        }
        <button class="odv-btn-primary h-12 w-full text-[15px]" type="submit" [disabled]="busy()">
          @if (busy()) {
            <span
              class="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
            ></span>
            {{ 'auth.processing' | t }}
          } @else {
            {{ (isRegister ? 'auth.register' : 'auth.login') | t }}
            <span class="material-symbols-rounded directional-icon !text-[20px]" aria-hidden="true"
              >arrow_forward</span
            >
          }
        </button>
      </form>

      @if (isRegister) {
        <p
          class="mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-emerald-600 dark:text-emerald-400"
        >
          <span class="material-symbols-rounded !text-[16px]" aria-hidden="true">redeem</span
          >{{ 'auth.trialNote' | t }}
        </p>
      }
      <div
        class="my-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500"
      >
        <span class="h-px flex-1 bg-slate-200 dark:bg-slate-800"></span
        >{{ (isRegister ? 'auth.hasAccount' : 'auth.newHere') | t
        }}<span class="h-px flex-1 bg-slate-200 dark:bg-slate-800"></span>
      </div>
      <a
        class="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-800 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white dark:hover:border-violet-500/60"
        [routerLink]="isRegister ? '/login' : '/register'"
      >
        <span class="material-symbols-rounded !text-[20px] text-violet-500" aria-hidden="true">{{
          isRegister ? 'login' : 'auto_awesome'
        }}</span
        >{{ (isRegister ? 'auth.login' : 'auth.registerCta') | t }}
      </a>
    </app-auth-shell>
  `,
})
export class AuthPage {
  readonly i18n = inject(I18nStore);
  readonly isRegister = inject(ActivatedRoute).snapshot.data['mode'] === 'register';
  readonly showPassword = signal(false);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly consent = signal(false);
  /** Satış ortağı kodu: odivon.com bağlantısından gelir ya da burada yazılır (isteğe bağlı). */
  readonly partnerCode = signal(pendingPartner()?.code ?? '');
  setPartnerCode(value: string): void {
    this.partnerCode.set(setPartnerCodeFromForm(value));
  }
  readonly model = signal({ name: '', company: '', email: '', password: '' });
  readonly authForm = form(this.model, (p) => {
    if (this.isRegister) required(p.name);
    if (this.isRegister) required(p.company);
    required(p.email);
    email(p.email);
    required(p.password);
    minLength(p.password, MIN_PASSWORD_LENGTH);
  });
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.authForm, async () => {
      this.busy.set(true);
      this.error.set('');
      try {
        const value = this.model();
        if (this.isRegister && !this.consent()) {
          this.error.set(this.i18n.t('auth.err.consent'));
          return;
        }
        if (this.isRegister)
          await this.auth.register(value.name, value.company, value.email, value.password);
        else await this.auth.signIn(value.email, value.password);
        await this.router.navigateByUrl(
          this.auth.session()?.emailVerified ? '/overview' : '/verify-email',
        );
      } catch (caught) {
        this.error.set(this.authError(caught));
      } finally {
        this.busy.set(false);
      }
    });
  }
  private authError(caught: unknown): string {
    const key = this.authErrorKey(caught);
    if (key) return this.i18n.t(key);
    const message = caught instanceof Error ? caught.message : '';
    return message && !message.startsWith('Firebase:') ? message : this.i18n.t('auth.err.generic');
  }
  private authErrorKey(caught: unknown): string | null {
    const code = (caught as { code?: string } | null)?.code ?? '';
    const message = caught instanceof Error ? caught.message : '';
    if (
      code.includes('invalid-credential') ||
      code.includes('wrong-password') ||
      code.includes('user-not-found')
    )
      return 'auth.err.credentials';
    if (
      code.includes('email-already-in-use') ||
      code === 'EMAIL_ALREADY_EXISTS' ||
      /already registered/i.test(message)
    )
      return 'auth.err.exists';
    if (code.includes('too-many-requests') || code === 'TOO_MANY_REQUESTS')
      return 'auth.err.tooMany';
    if (code.includes('network-request-failed')) return 'auth.err.network';
    if (code.includes('weak-password') || /password must be longer/i.test(message))
      return 'auth.err.weak';
    return null;
  }
}
