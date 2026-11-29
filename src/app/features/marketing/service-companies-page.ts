import { Component } from '@angular/core';
import { MarketingCta } from './marketing-cta';
import { MarketingFaq } from './marketing-faq';
import { injectMarketing } from './i18n/marketing-i18n';

@Component({
  selector: 'app-marketing-service-companies',
  imports: [MarketingCta, MarketingFaq],
  template: `
    <section class="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6">
      <span class="text-xs font-bold uppercase tracking-wider text-indigo-600">{{
        s.eyebrow
      }}</span>
      <h1
        class="mt-2 max-w-3xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white"
      >
        {{ s.title }}
      </h1>
      <p class="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
        {{ s.intro }}
      </p>
    </section>

    <section class="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-3">
      @for (item of benefits; track item.title) {
        <article class="odv-card p-6">
          <span
            class="grid size-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300"
            ><span class="material-symbols-rounded" aria-hidden="true">{{ item.icon }}</span></span
          >
          <h2 class="mt-4 text-lg font-black text-slate-900 dark:text-white">{{ item.title }}</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ item.body }}</p>
        </article>
      }
    </section>

    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h2 class="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
        {{ s.stepsTitle }}
      </h2>
      <ol class="mt-8 grid gap-5 md:grid-cols-4">
        @for (step of s.steps; track step.title; let i = $index) {
          <li class="odv-card p-6">
            <span
              class="grid size-9 place-items-center rounded-full bg-indigo-600 text-sm font-black text-white"
              >{{ i + 1 }}</span
            >
            <h3 class="mt-4 text-base font-black text-slate-900 dark:text-white">
              {{ step.title }}
            </h3>
            <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {{ step.body }}
            </p>
          </li>
        }
      </ol>
    </section>

    <app-marketing-faq [items]="faq" />
    <app-marketing-cta [title]="s.ctaTitle" [body]="s.ctaBody" />
  `,
})
export class ServiceCompaniesPage {
  private readonly c = injectMarketing().c;
  readonly s = this.c.service;
  readonly faq = this.c.faq.service;
  readonly benefits = ['groups', 'notifications_active', 'workspace_premium'].map(
    (icon, index) => ({
      icon,
      ...this.s.benefits[index],
    }),
  );
}
