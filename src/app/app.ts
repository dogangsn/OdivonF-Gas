import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VersionStore } from './core/version/version-store';
import { I18nStore, TranslatePipe } from './core/i18n/i18n';
import { SeoService } from './core/seo/seo';
import { RequestActivity } from './core/api/activity';
import { DialogHost } from './shared/ui/dialog';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslatePipe, DialogHost],
  template: `
    @if (activity.busy()) {
      <div
        class="pointer-events-none fixed inset-x-0 top-0 z-[95] h-[3px] overflow-hidden bg-indigo-500/10"
        role="progressbar"
        aria-label="Yükleniyor"
      >
        <div
          class="odv-progress-bar h-full w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400"
        ></div>
      </div>
    }
    <router-outlet />
    <app-dialog-host />
    @if (version.updateRequired()) {
      <div
        class="fixed inset-0 z-[90] grid place-items-center bg-slate-950/70 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-title"
      >
        <section class="odv-card max-w-md p-7 text-center">
          <span class="material-symbols-rounded mb-3 text-5xl text-indigo-600">system_update</span>
          <h2 id="update-title" class="text-xl font-black">{{ 'update.title' | t }}</h2>
          <p class="text-sm text-slate-500">{{ 'update.body' | t }}</p>
          <button type="button" class="odv-btn-primary mt-3 w-full" (click)="version.applyUpdate()">
            {{ 'update.action' | t }}
          </button>
        </section>
      </div>
    }
  `,
})
export class App {
  readonly version = inject(VersionStore);
  readonly activity = inject(RequestActivity);
  constructor() {
    inject(I18nStore);
    inject(SeoService).start();
    this.version.start();
  }
}
