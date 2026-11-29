import { DecimalPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketingCta } from './marketing-cta';
import { MarketingFaq } from './marketing-faq';
import { injectMarketing } from './i18n/marketing-i18n';
import {
  CALCULATOR_REFRIGERANTS,
  COMPONENT_GWP,
  co2EquivalentTonnes,
  leakCheckIntervalMonths,
  refrigerantGwp,
} from './refrigerants';

/** "R410A" → "R-410A", "R134A" → "R-134a", "R1234ZE" → "R-1234ze(E)". */
export function refrigerantLabel(key: string): string {
  if (key === 'SF6') return 'SF6';
  const match = /^R(\d+)([A-Z]*)$/.exec(key);
  if (!match) return key;
  const [, digits, suffix] = match;
  if (!suffix) return `R-${digits}`;
  if (!(key in COMPONENT_GWP)) return `R-${digits}${suffix}`;
  return `R-${digits}${suffix.toLowerCase()}${key === 'R1234ZE' ? '(E)' : ''}`;
}

@Component({
  selector: 'app-marketing-co2-calculator',
  imports: [DecimalPipe, RouterLink, MarketingCta, MarketingFaq],
  template: `
    <section class="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6">
      <span class="text-xs font-bold uppercase tracking-wider text-indigo-600">{{
        k.eyebrow
      }}</span>
      <h1
        class="mt-2 max-w-3xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white"
      >
        {{ k.title }}
      </h1>
      <p class="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
        {{ k.intro }}
      </p>
    </section>

    <section class="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_1fr]">
      <form class="odv-card space-y-5 p-6 sm:p-8" (submit)="$event.preventDefault()">
        <div>
          <label class="odv-label" for="calc-gas">{{ k.gas }}</label>
          <select id="calc-gas" class="odv-input" (change)="gas.set($any($event.target).value)">
            @for (key of refrigerants; track key) {
              <option [value]="key" [selected]="key === gas()">{{ label(key) }}</option>
            }
          </select>
        </div>
        <div>
          <label class="odv-label" for="calc-kg">{{ k.charge }}</label>
          <input
            id="calc-kg"
            class="odv-input"
            type="number"
            inputmode="decimal"
            min="0"
            step="0.01"
            [value]="kg()"
            (input)="kg.set(toNumber($any($event.target).value))"
          />
        </div>
        <fieldset class="space-y-3">
          <legend class="odv-label">{{ k.properties }}</legend>
          <label class="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
            <input
              type="checkbox"
              class="size-4 accent-indigo-600"
              [checked]="hermetic()"
              (change)="hermetic.set($any($event.target).checked)"
            />
            {{ k.hermetic }}
          </label>
          <label class="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
            <input
              type="checkbox"
              class="size-4 accent-indigo-600"
              [checked]="detection()"
              (change)="detection.set($any($event.target).checked)"
            />
            {{ k.detection }}
          </label>
        </fieldset>
      </form>

      <div
        class="rounded-3xl bg-gradient-to-br from-indigo-700 via-violet-800 to-slate-950 p-6 text-white sm:p-8"
        aria-live="polite"
      >
        <span class="text-xs font-bold uppercase tracking-wider text-indigo-200">{{
          k.result
        }}</span>
        <div class="mt-5 grid grid-cols-2 gap-4">
          <div class="rounded-2xl bg-white/10 p-5">
            <span class="text-xs font-bold uppercase tracking-wider text-indigo-200">{{
              k.gwp
            }}</span>
            <strong class="mt-2 block text-3xl font-black">{{
              gwp() | number: '1.0-3' : c.locale
            }}</strong>
          </div>
          <div class="rounded-2xl bg-white/10 p-5">
            <span class="text-xs font-bold uppercase tracking-wider text-indigo-200">{{
              k.tonnes
            }}</span>
            <strong class="mt-2 block text-3xl font-black">{{
              tonnes() | number: '1.0-3' : c.locale
            }}</strong>
          </div>
        </div>
        <div class="mt-4 rounded-2xl bg-white/10 p-5">
          <span class="text-xs font-bold uppercase tracking-wider text-indigo-200">{{
            k.leakCheck
          }}</span>
          <strong class="mt-2 block text-2xl font-black">{{ intervalText() }}</strong>
          <p class="mt-2 text-sm leading-6 text-indigo-100">{{ intervalNote() }}</p>
        </div>
        <a
          routerLink="/register"
          class="mt-6 inline-flex items-center rounded-xl bg-white px-5 py-3 text-sm font-black text-indigo-700"
          >{{ k.cta }}</a
        >
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h2 class="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
        {{ k.tableTitle }}
      </h2>
      <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
        {{ k.tableIntro }}
      </p>
      <div class="odv-card mt-6 overflow-x-auto">
        <table class="w-full min-w-[32rem] text-sm">
          <thead>
            <tr>
              <th scope="col" class="odv-th">{{ k.colGas }}</th>
              <th scope="col" class="odv-th">{{ k.gwp }}</th>
              <th scope="col" class="odv-th">{{ k.col5 }}</th>
              <th scope="col" class="odv-th">{{ k.col50 }}</th>
            </tr>
          </thead>
          <tbody>
            @for (row of table; track row.key) {
              <tr class="odv-row">
                <th scope="row" class="odv-td text-start font-bold">{{ row.label }}</th>
                <td class="odv-td">{{ row.gwp | number: '1.0-3' : c.locale }}</td>
                <td class="odv-td">{{ row.kg5 }}</td>
                <td class="odv-td">{{ row.kg50 }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>

    <app-marketing-faq [items]="faq" />
    <app-marketing-cta />
  `,
})
export class Co2CalculatorPage {
  readonly refrigerants = CALCULATOR_REFRIGERANTS;
  protected readonly c = injectMarketing().c;
  readonly k = this.c.calculator;
  readonly faq = this.c.faq.calculator;
  readonly label = refrigerantLabel;
  readonly gas = signal<string>('R410A');
  readonly kg = signal(10);
  readonly hermetic = signal(false);
  readonly detection = signal(false);

  readonly gwp = computed(() => refrigerantGwp(this.gas()) ?? 0);
  readonly tonnes = computed(() => co2EquivalentTonnes(this.kg(), this.gwp()));
  readonly interval = computed(() =>
    leakCheckIntervalMonths({
      co2EquivalentTonnes: this.tonnes(),
      hermeticallySealed: this.hermetic(),
      leakDetectionSystem: this.detection(),
      equipmentType: 'stationary-refrigeration',
    }),
  );
  readonly intervalText = computed(() =>
    this.interval() ? this.c.everyMonths(this.interval()!) : this.k.noInterval,
  );
  readonly intervalNote = computed(() => {
    const tonnes = this.tonnes();
    if (this.interval()) return this.k.noteRule;
    if (this.hermetic() && tonnes >= 5) return this.k.noteHermetic;
    return this.k.noteBelow;
  });

  readonly table = CALCULATOR_REFRIGERANTS.map((key) => {
    const gwp = refrigerantGwp(key) ?? 0;
    const threshold = (tonnes: number) =>
      gwp >= 1
        ? (Math.round(((tonnes * 1000) / gwp) * 100) / 100).toLocaleString(this.c.locale)
        : '—';
    return { key, label: refrigerantLabel(key), gwp, kg5: threshold(5), kg50: threshold(50) };
  });

  toNumber(value: string): number {
    const parsed = Number(value.replace(',', '.'));
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  }
}
