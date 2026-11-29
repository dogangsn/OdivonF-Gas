import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, OnDestroy, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { filter } from 'rxjs';
import { I18nStore } from '../../core/i18n/i18n';
import {
  CONTACT_EMAIL,
  MARKETING_LANGS,
  MARKETING_LANG_NAMES,
  MarketingPage,
  injectMarketing,
  marketingPath,
} from './i18n/marketing-i18n';

const NAV_PAGES = ['features', 'service', 'pricing', 'calculator'] as const;

@Component({
  selector: 'app-marketing-layout',
  host: { '(document:keydown.escape)': 'langMenuOpen.set(false)' },
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <a
      href="#icerik"
      class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-indigo-700"
      >{{ c.layout.skip }}</a
    >
    <header
      class="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-[#0b1120]/85"
    >
      <nav
        class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
        [attr.aria-label]="c.layout.mainMenu"
      >
        <a
          [routerLink]="m.link('home')"
          class="flex items-center gap-2.5"
          [attr.aria-label]="c.layout.homeAria"
        >
          <span
            class="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25"
            ><span class="material-symbols-rounded text-[20px]" aria-hidden="true"
              >verified_user</span
            ></span
          >
          <span class="leading-tight">
            <strong class="block text-base font-black text-slate-900 dark:text-white"
              >Odivon</strong
            >
            <span class="block text-[11px] font-bold text-indigo-600 dark:text-indigo-400"
              >F-Gas</span
            >
          </span>
        </a>
        <ul class="hidden items-center gap-1 lg:flex">
          @for (item of nav; track item.path) {
            <li>
              <a
                [routerLink]="item.path"
                routerLinkActive="bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                class="rounded-lg px-3 py-2 text-sm font-bold text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                >{{ item.label }}</a
              >
            </li>
          }
        </ul>
        <div class="flex items-center gap-2">
          <div class="relative">
            <button
              type="button"
              class="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              [attr.aria-expanded]="langMenuOpen()"
              aria-controls="dil-menu"
              (click)="langMenuOpen.set(!langMenuOpen())"
            >
              <span class="material-symbols-rounded text-[20px]" aria-hidden="true">language</span>
              <span class="uppercase">{{ m.lang }}</span>
              <span class="sr-only">{{ c.layout.language }}</span>
            </button>
            <ul
              id="dil-menu"
              class="absolute end-0 top-full z-50 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900"
              [class.hidden]="!langMenuOpen()"
              [attr.aria-label]="c.layout.language"
            >
              @for (item of languages(); track item.code) {
                <li>
                  <a
                    [routerLink]="item.path"
                    [attr.hreflang]="item.code"
                    [attr.lang]="item.code"
                    [attr.aria-current]="item.current ? 'true' : null"
                    class="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                    [class.text-indigo-700]="item.current"
                    >{{ item.name }}
                    @if (item.current) {
                      <span class="material-symbols-rounded text-[18px]" aria-hidden="true"
                        >check</span
                      >
                    }
                  </a>
                </li>
              }
            </ul>
          </div>
          <div class="hidden items-center gap-2 lg:flex">
            <a routerLink="/login" class="odv-btn-ghost">{{ c.layout.login }}</a>
            <a routerLink="/register" class="odv-btn-primary">{{ c.layout.signup }}</a>
          </div>
          <button
            type="button"
            class="odv-icon-btn lg:hidden"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="mobil-menu"
            (click)="menuOpen.set(!menuOpen())"
          >
            <span class="material-symbols-rounded" aria-hidden="true">{{
              menuOpen() ? 'close' : 'menu'
            }}</span>
            <span class="sr-only">{{ c.layout.menuToggle }}</span>
          </button>
        </div>
      </nav>
      @if (menuOpen()) {
        <div
          id="mobil-menu"
          class="border-t border-slate-200 px-4 pb-4 pt-2 lg:hidden dark:border-slate-800"
        >
          <ul class="space-y-1">
            @for (item of nav; track item.path) {
              <li>
                <a
                  [routerLink]="item.path"
                  class="block rounded-lg px-3 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200"
                  >{{ item.label }}</a
                >
              </li>
            }
          </ul>
          <div class="mt-3 grid grid-cols-2 gap-2">
            <a routerLink="/login" class="odv-btn-secondary justify-center">{{ c.layout.login }}</a>
            <a routerLink="/register" class="odv-btn-primary justify-center">{{
              c.layout.signupShort
            }}</a>
          </div>
        </div>
      }
    </header>

    <main id="icerik">
      <router-outlet />
    </main>

    <footer class="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0b1120]">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div class="md:col-span-2">
          <strong class="text-lg font-black text-slate-900 dark:text-white">Odivon F-Gas</strong>
          <p class="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            {{ c.layout.footerAbout }}
          </p>
        </div>
        <div>
          <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500">
            {{ c.layout.footerProduct }}
          </h2>
          <ul class="mt-3 space-y-2 text-sm">
            @for (item of nav; track item.path) {
              <li>
                <a
                  [routerLink]="item.path"
                  class="text-slate-600 hover:text-indigo-600 dark:text-slate-300"
                  >{{ item.label }}</a
                >
              </li>
            }
          </ul>
        </div>
        <div>
          <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500">
            {{ c.layout.footerCompany }}
          </h2>
          <ul class="mt-3 space-y-2 text-sm">
            <li>
              <a
                routerLink="/legal/privacy"
                class="text-slate-600 hover:text-indigo-600 dark:text-slate-300"
                >{{ c.layout.privacy }}</a
              >
            </li>
            <li>
              <a
                routerLink="/legal/terms"
                class="text-slate-600 hover:text-indigo-600 dark:text-slate-300"
                >{{ c.layout.terms }}</a
              >
            </li>
            <li>
              <a
                [href]="'mailto:' + contactEmail"
                class="text-slate-600 hover:text-indigo-600 dark:text-slate-300"
                >{{ contactEmail }}</a
              >
            </li>
            <li>
              <a
                href="https://odivon.com"
                class="text-slate-600 hover:text-indigo-600 dark:text-slate-300"
                >Odivon</a
              >
            </li>
          </ul>
        </div>
      </div>
      <nav
        class="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-4 gap-y-1 px-4 pb-6 text-xs sm:px-6"
        [attr.aria-label]="c.layout.language"
      >
        @for (item of languages(); track item.code) {
          <a
            [routerLink]="item.path"
            [attr.hreflang]="item.code"
            [attr.lang]="item.code"
            [attr.aria-current]="item.current ? 'true' : null"
            class="font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400"
            [class.text-indigo-700]="item.current"
            >{{ item.name }}</a
          >
        }
      </nav>
      <p
        class="border-t border-slate-100 py-5 text-center text-xs text-slate-400 dark:border-slate-800"
      >
        © 2026 Odivon. {{ c.layout.rights }}
      </p>
    </footer>
  `,
})
export class MarketingLayout implements OnDestroy {
  readonly m = injectMarketing();
  readonly c = this.m.c;
  readonly contactEmail = CONTACT_EMAIL;
  readonly nav = NAV_PAGES.map((page) => ({
    path: this.m.link(page),
    label: this.c.layout.nav[page],
  }));
  readonly menuOpen = signal(false);
  readonly langMenuOpen = signal(false);
  /** The current page, so the language menu links to the same page in each language. */
  readonly page = signal<MarketingPage>('home');
  private readonly i18n = inject(I18nStore);
  private readonly route = inject(ActivatedRoute);

  constructor() {
    // Remember the site language so sign-in and the app open in the same language.
    this.i18n.setLanguage(this.m.lang);
    const root = inject(DOCUMENT).documentElement;
    root.lang = this.m.lang;
    this.readPage();
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => {
        this.readPage();
        this.menuOpen.set(false);
        this.langMenuOpen.set(false);
      });
  }

  languages() {
    return MARKETING_LANGS.map((code) => ({
      code,
      name: MARKETING_LANG_NAMES[code],
      path: marketingPath(code, this.page()),
      current: code === this.m.lang,
    }));
  }

  private readPage() {
    const page = this.route.snapshot.firstChild?.data['page'] as MarketingPage | undefined;
    if (page) this.page.set(page);
  }

  ngOnDestroy() {
    this.i18n.applyDocument();
  }
}
