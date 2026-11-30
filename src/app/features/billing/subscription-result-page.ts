import { CurrencyPipe } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthStore } from '../../core/auth/auth-store';
import { BillingApi, PaymentSessionState } from './billing.api';

type Outcome = 'checking' | 'succeeded' | 'sandbox' | 'pending' | 'failed';

/** PayTR confirms by server notification, usually within seconds of the redirect back. */
const POLL_MS = 2500;
const POLL_LIMIT = 24;

@Component({
  selector: 'app-subscription-result-page',
  imports: [RouterLink, CurrencyPipe],
  template: `<div class="mx-auto max-w-xl px-1 py-8 sm:py-14">
    <section
      class="odv-card relative overflow-hidden p-7 text-center sm:p-10"
      aria-live="polite"
      [attr.aria-busy]="outcome() === 'checking'"
    >
      <div
        class="absolute inset-x-0 top-0 h-1"
        [class]="
          outcome() === 'failed'
            ? 'bg-rose-500'
            : outcome() === 'succeeded'
              ? 'bg-emerald-500'
              : 'bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400'
        "
      ></div>
      @switch (outcome()) {
        @case ('checking') {
          <span
            class="mx-auto grid size-16 place-items-center rounded-3xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"
            ><span class="material-symbols-rounded animate-spin !text-4xl" aria-hidden="true"
              >progress_activity</span
            ></span
          >
          <h1 class="mb-2 mt-5 text-2xl font-black">Ödemeniz doğrulanıyor</h1>
          <p class="m-0 text-sm leading-6 text-slate-500">
            PayTR'nin ödeme onayı bekleniyor. Bu genellikle birkaç saniye sürer; lütfen sayfayı
            kapatmayın.
          </p>
          <div
            class="mx-auto mt-6 h-1.5 max-w-60 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          >
            <div
              class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
              [style.width.%]="progress()"
            ></div>
          </div>
        }
        @case ('succeeded') {
          <span
            class="mx-auto grid size-16 place-items-center rounded-3xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
            ><span class="material-symbols-rounded !text-4xl" aria-hidden="true"
              >check_circle</span
            ></span
          >
          <h1 class="mb-2 mt-5 text-3xl font-black">Aboneliğiniz aktif</h1>
          <p class="m-0 text-sm leading-6 text-slate-500">
            Ödeme PayTR tarafından doğrulandı ve döneminiz hesabınıza işlendi. Makbuzunuz ödeme
            geçmişine eklendi.
          </p>
          @if (session(); as s) {
            <p class="mb-0 mt-4 text-sm font-bold">
              Tahsil edilen:
              {{ s.amountKurus / 100 | currency: 'TRY' : 'symbol-narrow' : '1.2-2' : 'tr-TR' }}
            </p>
          }
          <div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a class="odv-btn-primary" routerLink="/overview">Panele git</a>
            <a class="odv-btn-secondary" routerLink="/billing">Aboneliği görüntüle</a>
          </div>
        }
        @case ('sandbox') {
          <span
            class="mx-auto grid size-16 place-items-center rounded-3xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
            ><span class="material-symbols-rounded !text-4xl" aria-hidden="true"
              >science</span
            ></span
          >
          <h1 class="mb-2 mt-5 text-2xl font-black">Test ödemesi başarılı</h1>
          <p class="m-0 text-sm leading-6 text-slate-500">
            Ödeme PayTR test ortamında alındı. Test ödemeleri aboneliği uzatmaz; canlı ödemeye
            geçildiğinde aynı akış aboneliğinizi aktifleştirir.
          </p>
          <a class="odv-btn-primary mt-7" routerLink="/billing">Aboneliğe dön</a>
        }
        @case ('pending') {
          <span
            class="mx-auto grid size-16 place-items-center rounded-3xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
            ><span class="material-symbols-rounded !text-4xl" aria-hidden="true"
              >hourglass_top</span
            ></span
          >
          <h1 class="mb-2 mt-5 text-2xl font-black">Onay biraz gecikiyor</h1>
          <p class="m-0 text-sm leading-6 text-slate-500">
            Kartınızdan çekim yapıldıysa PayTR onayı birkaç dakika içinde hesabınıza işlenir. Tekrar
            ödeme yapmadan önce durumu yeniden kontrol edin.
          </p>
          <div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" class="odv-btn-primary" (click)="restart()">
              <span class="material-symbols-rounded" aria-hidden="true">refresh</span>Yeniden
              kontrol et
            </button>
            <a class="odv-btn-secondary" routerLink="/billing">Aboneliğe dön</a>
          </div>
        }
        @default {
          <span
            class="mx-auto grid size-16 place-items-center rounded-3xl bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
            ><span class="material-symbols-rounded !text-4xl" aria-hidden="true">error</span></span
          >
          <h1 class="mb-2 mt-5 text-3xl font-black">Ödeme tamamlanamadı</h1>
          <p class="m-0 text-sm leading-6 text-slate-500">
            Kartınızdan doğrulanmış bir tahsilat alınmadı. Bilgilerinizi kontrol edip yeni bir ödeme
            başlatabilirsiniz.
          </p>
          <a class="odv-btn-primary mt-7" routerLink="/billing">Planlara dön</a>
        }
      }
    </section>
    <p class="mt-4 text-center text-xs font-semibold text-slate-400">
      <span class="material-symbols-rounded align-middle !text-sm" aria-hidden="true">lock</span>
      Ödemeler PayTR güvencesiyle 3D Secure olarak alınır.
    </p>
  </div>`,
})
export class SubscriptionResultPage {
  readonly outcome = signal<Outcome>('checking');
  readonly session = signal<PaymentSessionState | null>(null);
  readonly progress = signal(8);
  private readonly api = inject(BillingApi);
  private readonly auth = inject(AuthStore);
  private readonly route = inject(ActivatedRoute);
  private timer?: ReturnType<typeof setTimeout>;
  private attempts = 0;
  private stopped = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.stopped = true;
      clearTimeout(this.timer);
    });
    void this.check();
  }

  restart(): void {
    this.attempts = 0;
    this.progress.set(8);
    this.outcome.set('checking');
    void this.check();
  }

  private async check(): Promise<void> {
    const id = this.route.snapshot.queryParamMap.get('paymentSession');
    if (!id) {
      const hint = this.route.snapshot.queryParamMap.get('payment');
      this.outcome.set(hint === 'succeeded' ? 'succeeded' : 'failed');
      return;
    }
    try {
      let session = await this.api.session(id);
      // iyzico can be re-queried; PayTR only reports by notification, so the session is re-read.
      if (session.status === 'pending' && session.provider !== 'paytr') {
        session = { ...session, ...(await this.api.reconcile(id).catch(() => ({}))) };
      }
      this.session.set(session);
      if (session.status === 'succeeded') {
        this.outcome.set(session.mode === 'sandbox' ? 'sandbox' : 'succeeded');
        if (session.mode !== 'sandbox') void this.auth.refreshProfile().catch(() => null);
        return;
      }
      if (session.status === 'failed' || session.status === 'abandoned') {
        this.outcome.set('failed');
        return;
      }
    } catch {
      // A network error while polling is retried like a pending result.
    }
    this.schedule();
  }

  private schedule(): void {
    if (this.stopped) return;
    this.attempts += 1;
    this.progress.set(Math.min(95, 8 + this.attempts * (87 / POLL_LIMIT)));
    if (this.attempts >= POLL_LIMIT) {
      this.outcome.set('pending');
      return;
    }
    this.timer = setTimeout(() => void this.check(), POLL_MS);
  }
}
