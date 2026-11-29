import { Component, inject, signal } from '@angular/core';
import { email, FormField, form, minLength, required, submit } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../core/auth/auth-store';
import { I18nStore, TranslatePipe } from '../../core/i18n/i18n';
import { AuthShell } from './auth-shell';

/** Firebase Auth's own floor; there are no other password rules. */
export const MIN_PASSWORD_LENGTH = 6;

@Component({
  selector: 'app-auth-page',
  imports: [FormField, RouterLink, TranslatePipe, AuthShell],
  template: `
    <app-auth-shell [wide]="true">
      <div
        class="grid w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-indigo-950/10 lg:grid-cols-[1fr_1.05fr] dark:border-slate-800 dark:bg-slate-900"
      >
        <!-- Brand side -->
        <aside
          class="relative hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-700 to-indigo-950 p-10 text-white lg:flex lg:flex-col xl:p-12"
        >
          <div
            class="absolute -end-24 -top-24 size-72 rounded-full bg-fuchsia-400/25 blur-3xl"
            aria-hidden="true"
          ></div>
          <div
            class="absolute -bottom-32 -start-16 size-72 rounded-full bg-indigo-300/20 blur-3xl"
            aria-hidden="true"
          ></div>
          <span
            class="relative inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-50"
            ><span class="size-1.5 rounded-full bg-emerald-300"></span
            >{{ 'auth.platform' | t }}</span
          >
          <h1
            class="relative mb-0 mt-6 text-3xl font-black leading-[1.15] tracking-tight xl:text-[2.1rem]"
          >
            {{ 'auth.headline' | t }}
          </h1>
          <p class="relative mt-4 text-sm leading-6 text-indigo-100/90">{{ 'auth.promise' | t }}</p>

          <!-- Sample of the check schedule the workspace keeps -->
          <div
            class="relative mt-8 overflow-hidden rounded-2xl border border-white/15 bg-white/[.08] shadow-xl shadow-indigo-950/30 backdrop-blur"
            aria-hidden="true"
          >
            <div class="flex items-center justify-between px-4 py-3 text-xs font-bold">
              <span class="inline-flex items-center gap-2"
                ><span class="material-symbols-rounded !text-[16px] text-indigo-200"
                  >event_upcoming</span
                >{{ 'auth.previewTitle' | t }}</span
              >
              <span class="rounded-full bg-rose-400/20 px-2 py-0.5 text-[11px] text-rose-100"
                >1 · {{ 'auth.previewOverdue' | t }}</span
              >
            </div>
            @for (row of preview; track row.name) {
              <div class="flex items-center gap-3 border-t border-white/10 px-4 py-2.5 text-sm">
                <span class="size-2 shrink-0 rounded-full" [class]="row.dot"></span>
                <span class="min-w-0 flex-1">
                  <strong class="block truncate text-[13px]">{{ row.name | t }}</strong
                  ><span class="text-[11px] text-indigo-200">{{ row.gas }}</span>
                </span>
                <span class="shrink-0 text-end text-[11px]">
                  <strong class="block text-white">{{ row.date }}</strong
                  ><span [class]="row.tone">{{ row.state | t }}</span>
                </span>
              </div>
            }
          </div>

          <ul class="relative mt-8 space-y-3 text-[13px] leading-5 text-indigo-50">
            @for (key of benefits; track key) {
              <li class="flex items-start gap-3">
                <span
                  class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-400/20 text-emerald-200"
                  ><span class="material-symbols-rounded !text-[14px]" aria-hidden="true"
                    >check</span
                  ></span
                >{{ key | t }}
              </li>
            }
          </ul>

          <div
            class="relative mt-auto flex flex-wrap gap-2 pt-10 text-[11px] font-bold text-indigo-100"
          >
            @for (item of trust; track item.key) {
              <span
                class="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5"
                ><span class="material-symbols-rounded !text-[15px]" aria-hidden="true">{{
                  item.icon
                }}</span
                >{{ item.key | t }}</span
              >
            }
          </div>
        </aside>

        <!-- Form side -->
        <section class="flex items-center px-6 py-8 sm:px-12 sm:py-12">
          <div class="mx-auto w-full max-w-sm">
            <nav
              class="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 text-sm font-bold dark:bg-slate-800/80"
              [attr.aria-label]="'auth.platform' | t"
            >
              <a
                routerLink="/login"
                class="rounded-lg px-3 py-2 text-center transition-colors"
                [class]="isRegister ? tabIdle : tabActive"
                [attr.aria-current]="isRegister ? null : 'page'"
                >{{ 'auth.tabLogin' | t }}</a
              >
              <a
                routerLink="/register"
                class="rounded-lg px-3 py-2 text-center transition-colors"
                [class]="isRegister ? tabActive : tabIdle"
                [attr.aria-current]="isRegister ? 'page' : null"
                >{{ 'auth.tabRegister' | t }}</a
              >
            </nav>

            <div class="mb-7 mt-8">
              <span
                class="text-[11px] font-extrabold uppercase tracking-[.16em] text-indigo-600 dark:text-indigo-400"
                >{{ (isRegister ? 'auth.newWorkspace' : 'auth.welcomeBack') | t }}</span
              >
              <h2 class="mb-1.5 mt-2 text-2xl font-black tracking-tight sm:text-[1.7rem]">
                {{ (isRegister ? 'auth.registerTitle' : 'auth.loginTitle') | t }}
              </h2>
              <p class="m-0 text-sm text-slate-500 dark:text-slate-400">
                {{ (isRegister ? 'auth.registerDesc' : 'auth.loginDesc') | t }}
              </p>
            </div>

            <form class="space-y-4" (submit)="onSubmit($event)" novalidate>
              @if (isRegister) {
                <label class="block"
                  ><span
                    class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                    >{{ 'auth.fullName' | t }}</span
                  >
                  <span class="relative block">
                    <span
                      class="pointer-events-none material-symbols-rounded absolute start-3.5 top-1/2 -translate-y-1/2 !text-[20px] text-slate-400"
                      aria-hidden="true"
                      >person</span
                    ><input
                      class="odv-input ps-11"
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
                  ><span
                    class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                    >{{ 'auth.company' | t }}</span
                  >
                  <span class="relative block">
                    <span
                      class="pointer-events-none material-symbols-rounded absolute start-3.5 top-1/2 -translate-y-1/2 !text-[20px] text-slate-400"
                      aria-hidden="true"
                      >apartment</span
                    ><input
                      class="odv-input ps-11"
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
                    class="odv-input ps-11"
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
                    class="odv-input pe-12 ps-11"
                    [type]="showPassword() ? 'text' : 'password'"
                    [formField]="authForm.password"
                    [autocomplete]="isRegister ? 'new-password' : 'current-password'"
                    [placeholder]="'auth.passwordPlaceholder' | t"
                  /><button
                    class="odv-icon-btn absolute end-1 top-1/2 -translate-y-1/2"
                    type="button"
                    (click)="showPassword.update((v) => !v)"
                    [attr.aria-label]="
                      (showPassword() ? 'auth.hidePassword' : 'auth.showPassword') | t
                    "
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
                  <span class="mt-1 block text-xs text-slate-400">{{
                    'auth.passwordHint' | t
                  }}</span>
                }
              </label>
              @if (isRegister) {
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
              <button
                class="odv-btn-primary h-12 w-full text-[15px]"
                type="submit"
                [disabled]="busy()"
              >
                @if (busy()) {
                  <span
                    class="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  ></span>
                  {{ 'auth.processing' | t }}
                } @else {
                  {{ (isRegister ? 'auth.register' : 'auth.login') | t }}
                  <span
                    class="material-symbols-rounded directional-icon !text-[20px]"
                    aria-hidden="true"
                    >arrow_forward</span
                  >
                }
              </button>
            </form>

            @if (isRegister) {
              <p
                class="mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-400"
              >
                <span class="material-symbols-rounded !text-[16px]" aria-hidden="true">redeem</span
                >{{ 'auth.trialNote' | t }}
              </p>
            }
            <p class="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {{ (isRegister ? 'auth.hasAccount' : 'auth.noAccount') | t }}
              <a
                class="font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                [routerLink]="isRegister ? '/login' : '/register'"
                >{{ (isRegister ? 'auth.loginLink' : 'auth.registerLink') | t }}</a
              >
            </p>
            <p
              class="mt-8 border-t border-slate-100 pt-5 text-center text-[11px] leading-5 text-slate-400 dark:border-slate-800"
            >
              <span
                class="material-symbols-rounded me-1 align-[-3px] !text-[14px]"
                aria-hidden="true"
                >lock</span
              >{{ 'auth.security' | t }}
            </p>
          </div>
        </section>
      </div>
    </app-auth-shell>
  `,
})
export class AuthPage {
  readonly benefits = ['auth.benefitAuto', 'auth.benefitSchedule', 'auth.benefitAudit'] as const;
  readonly trust = [
    { key: 'auth.trustEncrypted', icon: 'lock' },
    { key: 'auth.trustKvkk', icon: 'shield_person' },
    { key: 'auth.trustAudit', icon: 'history_edu' },
  ] as const;
  readonly preview = [
    {
      name: 'auth.previewCold',
      gas: 'R-404A · 12 kg · 56,7 t CO₂e',
      date: '02.11.2026',
      state: 'auth.previewOverdue',
      tone: 'font-bold text-rose-200',
      dot: 'bg-rose-400',
    },
    {
      name: 'auth.previewVrf',
      gas: 'R-410A · 15 kg · 33,8 t CO₂e',
      date: '21.11.2026',
      state: 'auth.previewSoon',
      tone: 'font-bold text-amber-200',
      dot: 'bg-amber-300',
    },
    {
      name: 'auth.previewHeatPump',
      gas: 'R-32 · 18 kg · 13,9 t CO₂e',
      date: '14.03.2027',
      state: 'auth.previewOk',
      tone: 'font-bold text-emerald-200',
      dot: 'bg-emerald-300',
    },
  ] as const;
  readonly tabActive = 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white';
  readonly tabIdle =
    'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white';
  readonly i18n = inject(I18nStore);
  readonly isRegister = inject(ActivatedRoute).snapshot.data['mode'] === 'register';
  readonly showPassword = signal(false);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly consent = signal(false);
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
