import { Component } from '@angular/core';
import { injectMarketing } from './i18n/marketing-i18n';
import { MarketingCta } from './marketing-cta';

@Component({
  selector: 'app-marketing-features',
  imports: [MarketingCta],
  template: `
    <section class="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6">
      <span class="text-xs font-bold uppercase tracking-wider text-indigo-600">{{
        f.eyebrow
      }}</span>
      <h1
        class="mt-2 max-w-3xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white"
      >
        {{ f.title }}
      </h1>
      <p class="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
        {{ f.intro }}
      </p>
    </section>

    @for (block of blocks; track block.title; let odd = $odd) {
      <section class="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div [class.lg:order-2]="odd">
          <span
            class="grid size-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300"
            ><span class="material-symbols-rounded" aria-hidden="true">{{ block.icon }}</span></span
          >
          <h2 class="mt-4 text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {{ block.title }}
          </h2>
          <p class="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
            {{ block.body }}
          </p>
          <ul class="mt-5 space-y-2.5">
            @for (point of block.points; track point) {
              <li class="flex gap-2 text-sm text-slate-700 dark:text-slate-200">
                <span
                  class="material-symbols-rounded text-[20px] text-emerald-600"
                  aria-hidden="true"
                  >check_circle</span
                >{{ point }}
              </li>
            }
          </ul>
        </div>
        @if (block.image) {
          <img
            [src]="block.image.src"
            [width]="block.image.width"
            [height]="block.image.height"
            [alt]="block.image.alt"
            loading="lazy"
            class="h-auto w-full rounded-3xl border border-slate-200/80 shadow-xl shadow-indigo-500/10 dark:border-slate-800"
          />
        } @else {
          <div class="odv-card grid gap-3 p-6 sm:grid-cols-2">
            @for (stat of block.stats; track stat.label) {
              <div class="rounded-2xl bg-slate-50 p-5 dark:bg-slate-800/60">
                <span class="odv-kpi-label">{{ stat.label }}</span>
                <strong class="mt-2 block text-2xl font-black text-slate-900 dark:text-white">{{
                  stat.value
                }}</strong>
              </div>
            }
          </div>
        }
      </section>
    }

    <app-marketing-cta />
  `,
})
export class FeaturesPage {
  readonly f = injectMarketing().c.features;
  /** Icons and screenshots are shared; titles, points and alt texts come from the copy. */
  readonly blocks = [
    {
      icon: 'inventory_2',
      image: { src: 'marketing/equipment-dark.webp', width: 1200, height: 922 },
    },
    {
      icon: 'event_upcoming',
      image: { src: 'marketing/leak-light.webp', width: 1200, height: 801 },
    },
    { icon: 'swap_horiz', image: null },
    { icon: 'verified_user', image: null },
  ].map((meta, index) => {
    const text = this.f.blocks[index];
    return {
      ...text,
      icon: meta.icon,
      image: meta.image ? { ...meta.image, alt: text.imageAlt } : null,
    };
  });
}
