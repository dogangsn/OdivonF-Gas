import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/i18n';
import { AuthLanguageMenu } from './auth-language-menu';

/** Shared frame for the entry screens: soft Odivon backdrop, brand bar and language picker. */
@Component({
  selector: 'app-auth-shell',
  imports: [RouterLink, TranslatePipe, AuthLanguageMenu],
  template: `
    <main
      class="relative isolate flex min-h-screen flex-col overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#0b1120] dark:text-white"
    >
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          class="absolute -top-40 start-[-10%] size-[34rem] rounded-full bg-indigo-400/25 blur-3xl dark:bg-indigo-600/20"
        ></div>
        <div
          class="absolute -bottom-48 end-[-8%] size-[30rem] rounded-full bg-violet-400/25 blur-3xl dark:bg-violet-700/20"
        ></div>
        <div
          class="absolute inset-0 bg-[radial-gradient(rgb(99_102_241/0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        ></div>
      </div>
      <header
        class="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5"
      >
        <a routerLink="/" class="flex items-center gap-2.5" [attr.aria-label]="'auth.backHome' | t">
          <span
            class="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25"
            ><span class="material-symbols-rounded !text-[22px]" aria-hidden="true"
              >verified_user</span
            ></span
          >
          <span class="leading-tight">
            <strong class="block text-base font-black tracking-tight">Odivon</strong>
            <span class="block text-[11px] font-bold text-slate-500 dark:text-slate-400">{{
              'auth.brandSub' | t
            }}</span>
          </span>
        </a>
        <div class="flex items-center gap-2">
          <a
            routerLink="/"
            class="hidden h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-bold text-slate-500 transition-colors hover:bg-white/70 hover:text-indigo-600 sm:inline-flex dark:text-slate-400 dark:hover:bg-slate-800/60"
            ><span class="material-symbols-rounded directional-icon !text-base" aria-hidden="true"
              >arrow_back</span
            >{{ 'auth.backHome' | t }}</a
          >
          <app-auth-language-menu />
        </div>
      </header>
      <div
        class="mx-auto flex w-full flex-1 items-center justify-center px-4 pb-10 pt-2 sm:px-6"
        [class.max-w-6xl]="wide()"
        [class.max-w-lg]="!wide()"
      >
        <ng-content />
      </div>
    </main>
  `,
})
export class AuthShell {
  /** Wide shell holds the two-column sign-in card; narrow is for single cards. */
  readonly wide = input(false);
}
