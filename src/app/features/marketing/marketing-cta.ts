import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_EMAIL, injectMarketing } from './i18n/marketing-i18n';

@Component({
  selector: 'app-marketing-cta',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div
        class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-violet-800 to-slate-950 p-8 text-white sm:p-12"
      >
        <div
          class="pointer-events-none absolute -end-16 -top-16 size-72 rounded-full bg-fuchsia-400/20 blur-3xl"
          aria-hidden="true"
        ></div>
        <div class="relative max-w-2xl">
          <h2 class="text-3xl font-black tracking-tight sm:text-4xl">
            {{ title() || m.c.cta.title }}
          </h2>
          <p class="mt-3 text-base leading-7 text-indigo-100">{{ body() || m.c.cta.body }}</p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a
              routerLink="/register"
              class="inline-flex items-center rounded-xl bg-white px-6 py-3 text-sm font-black text-indigo-700 shadow-lg transition hover:scale-[1.02]"
              >{{ m.c.cta.trial }}</a
            >
            <a
              [href]="demoMail"
              class="inline-flex items-center rounded-xl border border-white/25 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
              >{{ m.c.cta.demo }}</a
            >
            <a
              [routerLink]="m.link('pricing')"
              class="inline-flex items-center px-2 py-3 text-sm font-bold text-indigo-100 underline-offset-4 hover:underline"
              >{{ m.c.cta.pricing }}</a
            >
          </div>
        </div>
      </div>
    </section>
  `,
})
export class MarketingCta {
  readonly m = injectMarketing();
  readonly demoMail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(this.m.c.cta.demoSubject)}`;
  /** Optional overrides; the default CTA copy comes from the page language. */
  readonly title = input('');
  readonly body = input('');
}
