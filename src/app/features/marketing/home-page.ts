import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketingCta } from './marketing-cta';
import { MarketingFaq } from './marketing-faq';
import { CONTACT_EMAIL, injectMarketing } from './i18n/marketing-i18n';

@Component({
  selector: 'app-marketing-home',
  imports: [RouterLink, DecimalPipe, MarketingCta, MarketingFaq],
  template: `
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div
        class="pointer-events-none absolute -top-40 end-[-10rem] size-[36rem] rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/20"
        aria-hidden="true"
      ></div>
      <div
        class="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:pb-20 lg:pt-16"
      >
        <div>
          <span
            class="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300"
          >
            <span class="material-symbols-rounded text-[16px]" aria-hidden="true">gavel</span>
            {{ h.badge }}
          </span>
          <h1
            class="mt-5 text-4xl font-black leading-[1.1] tracking-tight text-slate-900 sm:text-5xl dark:text-white"
          >
            {{ h.h1Lead }}
            <span
              class="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent"
              >{{ h.h1Accent }}</span
            >
          </h1>
          <p class="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            {{ h.intro }}
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a routerLink="/register" class="odv-btn-primary px-6 py-3 text-base">{{
              c.cta.trial
            }}</a>
            <a [href]="demoMail" class="odv-btn-secondary px-6 py-3 text-base">{{ c.cta.demo }}</a>
          </div>
          <ul
            class="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400"
          >
            @for (item of h.heroNotes; track item) {
              <li class="flex items-center gap-1.5">
                <span
                  class="material-symbols-rounded text-[16px] text-indigo-600"
                  aria-hidden="true"
                  >check</span
                >{{ item }}
              </li>
            }
          </ul>
        </div>

        <!-- Product preview: the check schedule the app keeps for you -->
        <figure
          class="m-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900"
          [attr.aria-label]="h.previewAria"
        >
          <div
            class="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-700"
          >
            <div>
              <strong class="block text-sm text-slate-900 dark:text-white">{{
                h.previewTitle
              }}</strong>
              <span class="text-xs text-slate-500">{{ h.previewMeta }}</span>
            </div>
            <div class="flex gap-1.5 text-[11px] font-bold">
              <span
                class="rounded-full bg-rose-50 px-2.5 py-1 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                >{{ h.previewOverdue }}</span
              ><span
                class="rounded-full bg-amber-50 px-2.5 py-1 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                >{{ h.previewThisMonth }}</span
              >
            </div>
          </div>
          <table class="w-full text-left text-sm">
            <caption class="sr-only">
              {{
                h.previewCaption
              }}
            </caption>
            <thead>
              <tr class="text-[11px] uppercase tracking-wider text-slate-500">
                <th scope="col" class="px-5 py-2.5 font-bold">{{ h.colEquipment }}</th>
                <th scope="col" class="hidden px-3 py-2.5 font-bold sm:table-cell">
                  {{ h.colGas }}
                </th>
                <th scope="col" class="px-3 py-2.5 font-bold">{{ h.colNext }}</th>
              </tr>
            </thead>
            <tbody>
              @for (row of preview; track row.name) {
                <tr class="border-t border-slate-100 dark:border-slate-800">
                  <td class="px-5 py-3">
                    <strong class="block text-slate-900 dark:text-white">{{ row.name }}</strong
                    ><span class="text-xs text-slate-500">{{ row.place }}</span>
                  </td>
                  <td class="hidden px-3 py-3 sm:table-cell">
                    <span class="font-semibold text-slate-800 dark:text-slate-200">{{
                      row.gas
                    }}</span
                    ><span class="block text-xs text-slate-500"
                      >{{ row.co2 | number: '1.1-1' : c.locale }} t CO2e ·
                      {{ c.everyMonths(row.months) }}</span
                    >
                  </td>
                  <td class="px-3 py-3">
                    <span class="block font-semibold text-slate-800 dark:text-slate-200">{{
                      row.due
                    }}</span>
                    <span [class]="row.badge">{{ row.state }}</span>
                  </td>
                </tr>
              }
            </tbody>
          </table>
          <figcaption
            class="border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-950/40"
          >
            {{ h.previewNote }}
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- Trust strip -->
    <section
      class="border-y border-slate-200/80 bg-white/70 dark:border-slate-800 dark:bg-slate-900/40"
      [attr.aria-label]="h.trustAria"
    >
      <ul
        class="mx-auto grid max-w-7xl gap-4 px-4 py-8 text-sm sm:grid-cols-2 sm:px-6 lg:grid-cols-4"
      >
        @for (item of trust; track item.title) {
          <li class="flex items-start gap-3">
            <span
              class="material-symbols-rounded text-indigo-700 dark:text-indigo-300"
              aria-hidden="true"
              >{{ item.icon }}</span
            >
            <span
              ><strong class="block text-slate-900 dark:text-white">{{ item.title }}</strong
              ><span class="text-xs text-slate-500 dark:text-slate-400">{{ item.body }}</span></span
            >
          </li>
        }
      </ul>
    </section>

    <!-- Excel vs Odivon -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <span
        class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300"
        >{{ h.excelEyebrow }}</span
      >
      <h2
        class="mt-2 max-w-2xl text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white"
      >
        {{ h.excelTitle }}
      </h2>
      <div class="odv-card mt-10 overflow-x-auto">
        <table class="w-full min-w-[36rem] text-sm">
          <caption class="sr-only">
            {{
              h.excelCaption
            }}
          </caption>
          <thead class="bg-slate-50 dark:bg-slate-900">
            <tr>
              <th scope="col" class="odv-th">{{ h.colTask }}</th>
              <th scope="col" class="odv-th">{{ h.colExcel }}</th>
              <th scope="col" class="odv-th">Odivon F-Gas</th>
            </tr>
          </thead>
          <tbody>
            @for (row of h.comparison; track row.task) {
              <tr class="odv-row">
                <th scope="row" class="odv-td text-start font-bold text-slate-900 dark:text-white">
                  {{ row.task }}
                </th>
                <td class="odv-td text-slate-500">
                  <span class="flex items-start gap-2"
                    ><span
                      class="material-symbols-rounded text-[18px] text-rose-500"
                      aria-hidden="true"
                      >close</span
                    >{{ row.excel }}</span
                  >
                </td>
                <td class="odv-td text-slate-700 dark:text-slate-200">
                  <span class="flex items-start gap-2"
                    ><span
                      class="material-symbols-rounded text-[18px] text-indigo-600 dark:text-indigo-300"
                      aria-hidden="true"
                      >check</span
                    >{{ row.odivon }}</span
                  >
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>

    <!-- How it works -->
    <section
      class="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <span
          class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300"
          >{{ h.stepsEyebrow }}</span
        >
        <h2
          class="mt-2 max-w-2xl text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          {{ h.stepsTitle }}
        </h2>
        <ol class="mt-10 grid gap-5 md:grid-cols-3">
          @for (step of h.steps; track step.title; let index = $index) {
            <li class="odv-card p-6">
              <span
                class="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-black text-white shadow-md shadow-indigo-500/25"
                >{{ index + 1 }}</span
              >
              <h3 class="mt-4 text-lg font-black text-slate-900 dark:text-white">
                {{ step.title }}
              </h3>
              <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {{ step.body }}
              </p>
            </li>
          }
        </ol>
      </div>
    </section>

    <!-- Modules -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <span
        class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300"
        >{{ h.modulesEyebrow }}</span
      >
      <h2
        class="mt-2 max-w-2xl text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white"
      >
        {{ h.modulesTitle }}
      </h2>
      <div class="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        @for (item of modules; track item.title) {
          <article class="flex gap-4">
            <span
              class="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300"
              ><span class="material-symbols-rounded" aria-hidden="true">{{
                item.icon
              }}</span></span
            >
            <div>
              <h3 class="text-base font-black text-slate-900 dark:text-white">{{ item.title }}</h3>
              <p class="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {{ item.body }}
              </p>
            </div>
          </article>
        }
      </div>
      <a
        [routerLink]="m.link('features')"
        class="mt-10 inline-flex items-center gap-1 text-sm font-bold text-indigo-700 dark:text-indigo-300"
        >{{ h.allFeatures }}
        <span class="material-symbols-rounded directional-icon text-[18px]" aria-hidden="true"
          >arrow_forward</span
        ></a
      >
    </section>

    <!-- Thresholds -->
    <section class="bg-slate-50 py-16 dark:bg-slate-950/40">
      <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <span
            class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300"
            >{{ h.thresholdEyebrow }}</span
          >
          <h2
            class="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {{ h.thresholdTitle }}
          </h2>
          <p class="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            {{ h.thresholdBody }}
          </p>
          <a [routerLink]="m.link('calculator')" class="odv-btn-primary mt-6 inline-flex">{{
            h.thresholdCta
          }}</a>
        </div>
        <div class="odv-card overflow-hidden">
          <table class="w-full text-sm">
            <caption class="sr-only">
              {{
                h.thresholdCaption
              }}
            </caption>
            <thead>
              <tr>
                <th scope="col" class="odv-th">{{ h.colAmount }}</th>
                <th scope="col" class="odv-th">{{ h.colPeriod }}</th>
                <th scope="col" class="odv-th">{{ h.colLds }}</th>
              </tr>
            </thead>
            <tbody>
              @for (row of thresholds; track row.base) {
                <tr class="odv-row">
                  <td class="odv-td font-bold">{{ row.range ?? '500 ' + h.andAbove }}</td>
                  <td class="odv-td">{{ c.everyMonths(row.base) }}</td>
                  <td class="odv-td">{{ c.everyMonths(row.lds) }}</td>
                </tr>
              }
            </tbody>
          </table>
          <p class="px-5 py-3 text-xs text-slate-500 dark:text-slate-400">
            {{ h.thresholdNote }}
          </p>
        </div>
      </div>
    </section>

    <!-- Audience -->
    <section class="mx-auto grid max-w-7xl gap-5 px-4 py-16 sm:px-6 md:grid-cols-2">
      <article class="odv-card p-8">
        <span
          class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300"
          >{{ h.serviceEyebrow }}</span
        >
        <h2 class="mt-2 text-2xl font-black text-slate-900 dark:text-white">
          {{ h.serviceTitle }}
        </h2>
        <p class="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {{ h.serviceBody }}
        </p>
        <a
          [routerLink]="m.link('service')"
          class="mt-5 inline-flex text-sm font-bold text-indigo-700 dark:text-indigo-300"
          >{{ h.serviceLink }}</a
        >
      </article>
      <article class="odv-card p-8">
        <span
          class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300"
          >{{ h.businessEyebrow }}</span
        >
        <h2 class="mt-2 text-2xl font-black text-slate-900 dark:text-white">
          {{ h.businessTitle }}
        </h2>
        <p class="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {{ h.businessBody }}
        </p>
        <a
          [routerLink]="m.link('pricing')"
          class="mt-5 inline-flex text-sm font-bold text-indigo-700 dark:text-indigo-300"
          >{{ h.businessLink }}</a
        >
      </article>
    </section>

    <app-marketing-faq [items]="faq" />
    <app-marketing-cta />
  `,
})
export class HomePage {
  readonly m = injectMarketing();
  readonly c = this.m.c;
  readonly h = this.c.home;
  readonly faq = this.c.faq.home;
  readonly demoMail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(this.c.cta.demoSubject)}`;
  /** Sample rows: texts come from the copy, numbers and colours are the same in every language. */
  readonly preview = [
    {
      gas: 'R-404A · 12 kg',
      co2: 56.7,
      months: 6,
      badge: 'text-xs font-bold text-rose-700 dark:text-rose-300',
    },
    {
      gas: 'R-410A · 15 kg',
      co2: 33.8,
      months: 12,
      badge: 'text-xs font-bold text-amber-700 dark:text-amber-300',
    },
    { gas: 'R-448A · 24 kg', co2: 35.9, months: 12, badge: 'text-xs font-bold text-slate-500' },
    {
      gas: 'R-32 · 18 kg',
      co2: 13.9,
      months: 12,
      badge: 'text-xs font-bold text-indigo-700 dark:text-indigo-300',
    },
  ].map((row, index) => ({ ...row, ...this.h.previewRows[index] }));
  readonly trust = ['gavel', 'history', 'shield_lock', 'support_agent'].map((icon, index) => ({
    icon,
    ...this.h.trust[index],
  }));
  readonly modules = [
    'inventory_2',
    'event_upcoming',
    'swap_horiz',
    'badge',
    'fact_check',
    'group',
  ].map((icon, index) => ({ icon, ...this.h.modules[index] }));
  readonly thresholds = [
    { range: '5 – 50', base: 12, lds: 24 },
    { range: '50 – 500', base: 6, lds: 12 },
    { range: null, base: 3, lds: 6 },
  ] as const;
}
