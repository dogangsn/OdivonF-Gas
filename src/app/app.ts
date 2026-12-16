import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { capturePartnerFromUrl } from './core/partner/partner-code';
import { VersionStore } from './core/version/version-store';
import { I18nStore } from './core/i18n/i18n';
import { SeoService } from './core/seo/seo';
import { RequestActivity } from './core/api/activity';
import { DialogHost } from './shared/ui/dialog';
import { UpdateDialog } from './core/version/update-dialog';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DialogHost, UpdateDialog],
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
    <app-update-dialog />
  `,
})
export class App {
  readonly version = inject(VersionStore);
  readonly activity = inject(RequestActivity);
  constructor() {
    inject(I18nStore);
    inject(SeoService).start();
    this.version.start();
    // Satış ortağı bağlantısı (odivon.com → ?partner=KOD): işletme sahibinin ilk girişine kadar saklanır.
    if (typeof window !== 'undefined') capturePartnerFromUrl(window.location.search);
  }
}
