import { Component, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/i18n';
import { AuthLanguageMenu } from './auth-language-menu';

/**
 * Full-screen frame shared by the entry screens, laid out like the other
 * Odivon products (Vet, Farm): an illustrated product panel on one side and
 * the form on the other, with theme and language controls on top.
 */
@Component({
  selector: 'app-auth-shell',
  imports: [RouterLink, TranslatePipe, AuthLanguageMenu],
  template: `
    <main
      class="grid min-h-dvh bg-slate-50 text-slate-900 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-4 lg:p-4 dark:bg-[#0b1120] dark:text-white"
    >
      <!-- Product panel -->
      <aside
        class="relative hidden overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#1e1b4b] via-[#2e1065] to-[#0b1120] p-10 text-white lg:flex lg:flex-col xl:p-12"
      >
        <div class="pointer-events-none absolute inset-0" aria-hidden="true">
          <div
            class="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:24px_24px]"
          ></div>
          <div
            class="absolute -end-24 top-1/4 size-[28rem] rounded-full bg-violet-600/30 blur-3xl"
          ></div>
          <div
            class="absolute -bottom-24 -start-24 size-96 rounded-full bg-indigo-600/25 blur-3xl"
          ></div>
        </div>

        <a routerLink="/" class="relative flex w-fit items-center gap-3">
          <span
            class="grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/10 shadow-lg shadow-indigo-950/40 backdrop-blur"
            ><span class="material-symbols-rounded !text-[24px] text-violet-200" aria-hidden="true"
              >mode_fan</span
            ></span
          >
          <span class="leading-tight">
            <strong class="block text-xl font-black tracking-tight"
              >Odivon<span
                class="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent"
                >F-GAS</span
              ></strong
            >
            <span
              class="block text-[10px] font-bold uppercase tracking-[.2em] text-indigo-200/80"
              >{{ 'auth.platform' | t }}</span
            >
          </span>
        </a>

        <!-- Illustration: an outdoor unit with live record cards around it -->
        <div class="relative my-10 flex flex-1 items-center justify-center" aria-hidden="true">
          <div class="relative h-[19rem] w-full max-w-[30rem]">
            <div
              class="absolute inset-x-[22%] inset-y-[14%] rounded-[2rem] border border-white/15 bg-white/[.04] shadow-2xl shadow-violet-950/50"
            >
              <div class="flex h-full items-center justify-center gap-5 p-6">
                <div
                  class="relative grid aspect-square h-[70%] place-items-center rounded-full border-4 border-white/15 bg-[#0b1120]/60"
                >
                  <span
                    class="material-symbols-rounded animate-[spin_6s_linear_infinite] !text-[4.5rem] text-violet-300/80"
                    >mode_fan</span
                  >
                </div>
                <div class="flex flex-col gap-2">
                  @for (i of [1, 2, 3, 4, 5]; track i) {
                    <span class="block h-1.5 w-10 rounded-full bg-white/15"></span>
                  }
                </div>
              </div>
            </div>
            @for (card of cards; track card.title) {
              <div
                class="absolute flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0f172a]/80 px-3.5 py-2.5 shadow-xl shadow-black/30 backdrop-blur"
                [class]="card.pos"
              >
                <span class="grid size-9 place-items-center rounded-xl" [class]="card.iconTone"
                  ><span class="material-symbols-rounded !text-[20px]">{{ card.icon }}</span></span
                >
                <span class="leading-tight">
                  <strong class="block text-[13px]">{{ card.title | t }}</strong>
                  <span class="text-[11px] font-bold" [class]="card.subTone"
                    >● {{ card.sub | t }}</span
                  >
                </span>
              </div>
            }
          </div>
        </div>

        <div class="relative text-center">
          <h1 class="m-0 text-3xl font-black leading-tight tracking-tight xl:text-4xl">
            {{ 'auth.heroTitle' | t }}
            <span
              class="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent"
              >{{ 'auth.heroHighlight' | t }}</span
            >
          </h1>
          <p class="mx-auto mt-3 max-w-lg text-sm leading-6 text-indigo-100/80">
            {{ 'auth.promise' | t }}
          </p>
          <div
            class="mt-6 flex flex-wrap justify-center gap-2 text-[11px] font-bold text-indigo-100"
          >
            @for (item of chips; track item.key) {
              <span
                class="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5"
                ><span
                  class="material-symbols-rounded !text-[15px] text-violet-300"
                  aria-hidden="true"
                  >{{ item.icon }}</span
                >{{ item.key | t }}</span
              >
            }
          </div>
        </div>
      </aside>

      <!-- Form side -->
      <section class="flex min-h-dvh flex-col px-5 py-5 sm:px-10 lg:min-h-0 lg:py-4">
        <header class="flex items-center justify-between gap-3">
          <a routerLink="/" class="flex items-center gap-2.5 lg:invisible">
            <span
              class="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25"
              ><span class="material-symbols-rounded !text-[22px]" aria-hidden="true"
                >mode_fan</span
              ></span
            >
            <strong class="whitespace-nowrap text-lg font-black tracking-tight"
              >Odivon<span class="text-violet-600 dark:text-violet-400">F-GAS</span></strong
            >
          </a>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 text-xs font-bold text-slate-700 transition-colors hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
              (click)="toggleTheme()"
            >
              <span class="material-symbols-rounded !text-[18px]" aria-hidden="true">{{
                dark() ? 'light_mode' : 'dark_mode'
              }}</span
              ><span class="hidden sm:inline">{{
                (dark() ? 'auth.themeLight' : 'auth.themeDark') | t
              }}</span>
            </button>
            <app-auth-language-menu />
          </div>
        </header>

        <div class="flex flex-1 items-center justify-center py-8">
          <div class="w-full max-w-[26rem]">
            <ng-content />
          </div>
        </div>

        <footer
          class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-400 dark:text-slate-500"
        >
          <span>© {{ year }} OdivonF-GAS. {{ 'auth.rights' | t }}</span>
          <span class="inline-flex items-center gap-1.5"
            ><span class="material-symbols-rounded !text-[14px] text-violet-500" aria-hidden="true"
              >lock</span
            >{{ 'auth.secure' | t }}</span
          >
        </footer>
      </section>
    </main>
  `,
})
export class AuthShell {
  readonly year = new Date().getFullYear();
  readonly dark = signal(this.readTheme());
  readonly cards = [
    {
      title: 'auth.cardGas',
      sub: 'auth.cardGasSub',
      icon: 'propane_tank',
      iconTone: 'bg-violet-500/20 text-violet-300',
      subTone: 'text-violet-300',
      pos: 'start-0 top-2',
    },
    {
      title: 'auth.cardCheck',
      sub: 'auth.previewSoon',
      icon: 'event_upcoming',
      iconTone: 'bg-amber-500/20 text-amber-300',
      subTone: 'text-amber-300',
      pos: 'end-0 top-16',
    },
    {
      title: 'auth.cardCo2',
      sub: 'auth.cardCo2Sub',
      icon: 'eco',
      iconTone: 'bg-sky-500/20 text-sky-300',
      subTone: 'text-sky-300',
      pos: 'start-4 bottom-10',
    },
    {
      title: 'auth.trustAudit',
      sub: 'auth.cardAuditSub',
      icon: 'verified',
      iconTone: 'bg-emerald-500/20 text-emerald-300',
      subTone: 'text-emerald-300',
      pos: 'end-2 bottom-0',
    },
  ] as const;
  readonly chips = [
    { key: 'auth.chipAuto', icon: 'calculate' },
    { key: 'auth.chipSchedule', icon: 'event_available' },
    { key: 'auth.chipReport', icon: 'description' },
  ] as const;
  private readonly document = inject(DOCUMENT);

  constructor() {
    this.document.documentElement.classList.toggle('dark', this.dark());
  }

  toggleTheme(): void {
    this.dark.update((v) => !v);
    this.document.documentElement.classList.toggle('dark', this.dark());
    try {
      localStorage.setItem('odivon:theme', this.dark() ? 'dark' : 'light');
    } catch {
      /* storage unavailable */
    }
  }

  private readTheme(): boolean {
    try {
      const stored = localStorage.getItem('odivon:theme');
      if (stored) return stored === 'dark';
    } catch {
      /* storage unavailable */
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  }
}
