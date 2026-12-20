import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import {
  FormField,
  email,
  form,
  minLength,
  required,
  submit,
  validate,
} from '@angular/forms/signals';
import { AuthStore } from '../../core/auth/auth-store';
import { AppDatePipe } from '../../shared/ui/app-date.pipe';
import { DialogService } from '../../shared/ui/dialog';
import { PageHeader } from '../../shared/ui/page-header';
import { SkeletonCards } from '../../shared/ui/skeleton';
import { SlideOver } from '../../shared/ui/slide-over';
import { daysFromToday } from '../../shared/date';
import {
  BillingApi,
  BillingStatus,
  BuyerDraft,
  FgasEntitlements,
  PaymentRecord,
  SaasPlan,
} from './billing.api';
import {
  INCLUDED_IN_ALL,
  normalizePhone,
  planContent,
  recommendedPlanId,
  validIdentityNumber,
  yearlySaving,
} from './billing-plans';

type Cycle = 'monthly' | 'yearly';

const TRIAL_DAYS = 14;

@Component({
  selector: 'app-billing-page',
  imports: [PageHeader, SlideOver, FormField, CurrencyPipe, AppDatePipe, SkeletonCards],
  template: `
    <div class="space-y-6">
      <app-page-header
        icon="credit_card"
        eyebrow="HESAP VE FATURALAMA"
        title="Abonelik Yönetimi"
        description="Planınızı seçin, PayTR güvenli ödeme ile aboneliğinizi başlatın veya uzatın, makbuzlarınızı görün."
      >
        @if (!loading()) {
          <button actions type="button" class="odv-btn-secondary" (click)="load()">
            <span class="material-symbols-rounded" aria-hidden="true">refresh</span>Yenile
          </button>
        }
      </app-page-header>

      @if (loading()) {
        <div class="space-y-6" aria-label="Abonelik bilgileri yükleniyor">
          <div class="odv-skeleton h-48 !rounded-3xl"></div>
          <app-skeleton-cards [count]="3" [height]="120" gridClass="sm:grid-cols-3" />
          <app-skeleton-cards [count]="3" [height]="420" gridClass="lg:grid-cols-3" />
        </div>
      } @else if (error()) {
        <div class="odv-card mx-auto max-w-lg p-10 text-center" role="alert">
          <span
            class="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300"
            ><span class="material-symbols-rounded !text-3xl" aria-hidden="true"
              >cloud_off</span
            ></span
          >
          <h2 class="mb-1 mt-4 text-xl font-black">Abonelik bilgileri alınamadı</h2>
          <p class="text-sm text-slate-500">{{ error() }}</p>
          <button type="button" class="odv-btn-primary mt-3" (click)="load()">
            <span class="material-symbols-rounded" aria-hidden="true">refresh</span>Tekrar dene
          </button>
        </div>
      } @else {
        <!-- Current access -->
        @if (status(); as state) {
          <section
            class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 p-6 text-white shadow-xl shadow-indigo-950/20 sm:p-8"
          >
            <div
              class="pointer-events-none absolute -end-24 -top-24 size-72 rounded-full bg-violet-500/25 blur-3xl"
            ></div>
            <div
              class="pointer-events-none absolute -bottom-32 start-1/3 size-72 rounded-full bg-indigo-500/20 blur-3xl"
            ></div>
            <div class="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <span [class]="statusBadge(state)">{{ statusLabel(state) }}</span>
                  @if (currentPlan(); as plan) {
                    <span
                      class="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-indigo-100"
                      >{{ plan.name }} planı</span
                    >
                  }
                </div>
                <h2 class="mb-2 mt-4 text-3xl font-black tracking-tight sm:text-4xl">
                  {{ headline(state) }}
                </h2>
                <p class="m-0 max-w-2xl text-sm leading-6 text-slate-300">
                  {{ subline(state) }}
                </p>
                @if (accessProgress(state) !== null) {
                  <div class="mt-5 max-w-md">
                    <div class="h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        class="h-full rounded-full bg-gradient-to-r from-indigo-400 to-violet-400 transition-all"
                        [style.width.%]="accessProgress(state)"
                      ></div>
                    </div>
                    <div class="mt-2 flex justify-between text-[11px] font-semibold text-slate-400">
                      <span>Bugün</span
                      ><span>{{ state.subscriptionEndsAt | appDate: { relative: false } }}</span>
                    </div>
                  </div>
                }
              </div>
              <div class="grid gap-3 sm:grid-cols-2 lg:w-80 lg:grid-cols-1">
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <div class="flex items-center gap-3">
                    <span
                      class="grid size-10 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300"
                      ><span class="material-symbols-rounded" aria-hidden="true"
                        >shield_lock</span
                      ></span
                    >
                    <div>
                      <strong class="block text-sm">PayTR güvenli ödeme</strong
                      ><span class="text-xs text-slate-400"
                        >3D Secure · kart bilgisi Odivon'da tutulmaz</span
                      >
                    </div>
                  </div>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <div class="flex items-center gap-3">
                    <span
                      class="grid size-10 place-items-center rounded-xl bg-indigo-400/15 text-indigo-200"
                      ><span class="material-symbols-rounded" aria-hidden="true"
                        >apartment</span
                      ></span
                    >
                    <div class="min-w-0">
                      <strong class="block truncate text-sm">{{
                        auth.session()?.tenantName || 'Şirket hesabı'
                      }}</strong
                      ><span class="text-xs text-slate-400"
                        >Abonelik bu şirket hesabına işlenir</span
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        }

        <!-- Usage -->
        @if (entitlements(); as access) {
          <section aria-labelledby="usage-title">
            <div class="mb-3 flex items-end justify-between gap-3">
              <div>
                <h2 id="usage-title" class="m-0 text-lg font-black">Plan kullanımı</h2>
                <p class="mb-0 mt-1 text-xs font-semibold text-slate-500">
                  {{ planName(access.planId) }} planı sınırlarına göre anlık kullanım
                </p>
              </div>
            </div>
            <div class="grid gap-4 sm:grid-cols-3">
              @for (meter of meters(); track meter.label) {
                <article class="odv-card p-5">
                  <div class="flex items-center justify-between">
                    <span class="odv-kpi-label">{{ meter.label }}</span>
                    <span class="odv-kpi-icon" [class]="meter.iconClass"
                      ><span class="material-symbols-rounded" aria-hidden="true">{{
                        meter.icon
                      }}</span></span
                    >
                  </div>
                  <div class="mt-3 flex items-baseline gap-1.5">
                    <strong class="text-3xl font-black tracking-tight">{{
                      meter.usedLabel
                    }}</strong>
                    <span class="text-sm font-bold text-slate-400">/ {{ meter.maxLabel }}</span>
                  </div>
                  <div
                    class="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                    role="meter"
                    [attr.aria-label]="meter.label + ' kullanımı'"
                    [attr.aria-valuenow]="meter.used"
                    aria-valuemin="0"
                    [attr.aria-valuemax]="meter.max ?? meter.used"
                  >
                    <div
                      class="h-full rounded-full transition-all"
                      [class]="meter.barClass"
                      [style.width.%]="meter.percent"
                    ></div>
                  </div>
                  <span class="mt-2 block text-xs font-semibold" [class]="meter.noteClass">{{
                    meter.note
                  }}</span>
                </article>
              }
            </div>
          </section>
        }

        <!-- Plans -->
        <section aria-labelledby="plans-title">
          <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="plans-title" class="m-0 text-xl font-black">Planlar</h2>
              <p class="mb-0 mt-1 text-sm text-slate-500">
                Fiyatlar Odivon abonelik servisinden anlık alınır; ödeme tutarı sunucuda hesaplanır.
              </p>
            </div>
            <div class="flex items-center gap-2">
              <div class="odv-segment" role="group" aria-label="Ödeme dönemi">
                <button
                  type="button"
                  class="odv-segment-item"
                  [attr.aria-pressed]="cycle() === 'monthly'"
                  (click)="cycle.set('monthly')"
                >
                  Aylık</button
                ><button
                  type="button"
                  class="odv-segment-item"
                  [attr.aria-pressed]="cycle() === 'yearly'"
                  (click)="cycle.set('yearly')"
                >
                  Yıllık
                  @if (bestSaving(); as saving) {
                    <span
                      class="ms-1 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-black text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      >%{{ saving }} avantaj</span
                    >
                  }
                </button>
              </div>
            </div>
          </div>
          @if (plans().length) {
            <div class="grid gap-5 lg:grid-cols-3">
              @for (plan of plans(); track plan.id) {
                @let content = planContent(plan.id);
                @let featured = plan.id === recommended();
                @let current = isCurrent(plan);
                <article
                  class="odv-card relative flex flex-col p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg sm:p-7"
                  [class.ring-2]="featured || current"
                  [class.ring-indigo-500]="featured && !current"
                  [class.ring-emerald-500]="current"
                >
                  @if (current) {
                    <span
                      class="absolute end-5 top-5 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-black tracking-wide text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      >MEVCUT PLAN</span
                    >
                  } @else if (featured) {
                    <span
                      class="absolute end-5 top-5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 px-2.5 py-1 text-[10px] font-black tracking-wide text-white"
                      >EN ÇOK TERCİH EDİLEN</span
                    >
                  }
                  <span
                    class="grid size-12 place-items-center rounded-2xl"
                    [class]="
                      featured
                        ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25'
                        : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300'
                    "
                    ><span class="material-symbols-rounded" aria-hidden="true">{{
                      content.icon
                    }}</span></span
                  >
                  <h3 class="mb-0 mt-4 text-xl font-black">{{ plan.name }}</h3>
                  <p class="mb-0 mt-1.5 min-h-10 text-sm leading-5 text-slate-500">
                    {{ content.tagline }}
                  </p>
                  <div class="mt-6">
                    @if (price(plan) !== null) {
                      <div class="flex items-baseline gap-1.5">
                        <strong class="text-4xl font-black tracking-tight">{{
                          price(plan) | currency: 'TRY' : 'symbol-narrow' : '1.0-0' : 'tr-TR'
                        }}</strong>
                        <span class="text-sm font-semibold text-slate-500"
                          >/ {{ cycle() === 'monthly' ? 'ay' : 'yıl' }}</span
                        >
                      </div>
                      <p class="mb-0 mt-1.5 min-h-5 text-xs font-semibold">
                        @if (cycle() === 'yearly' && plan.yearly) {
                          <span class="text-slate-500"
                            >Aylık yaklaşık
                            {{
                              plan.yearly / 12
                                | currency: 'TRY' : 'symbol-narrow' : '1.0-0' : 'tr-TR'
                            }}</span
                          >
                          @if (planSaving(plan); as s) {
                            <span class="text-emerald-600 dark:text-emerald-400">
                              ·
                              {{ s.amount | currency: 'TRY' : 'symbol-narrow' : '1.0-0' : 'tr-TR' }}
                              tasarruf</span
                            >
                          }
                        } @else if (cycle() === 'monthly' && plan.yearly) {
                          <span class="text-slate-500">Yıllık ödemede daha avantajlı</span>
                        }
                      </p>
                    } @else {
                      <strong class="text-2xl font-black text-slate-400"
                        >Bu dönemde satılmıyor</strong
                      >
                      <p class="mb-0 mt-1.5 text-xs font-semibold text-slate-500">
                        Diğer ödeme dönemini seçin.
                      </p>
                    }
                  </div>
                  <ul
                    class="my-6 flex-1 space-y-3 border-t border-slate-100 pt-5 text-sm dark:border-slate-800"
                  >
                    @for (feature of content.features; track feature) {
                      <li class="flex items-start gap-2.5">
                        <span
                          class="material-symbols-rounded mt-px !text-lg text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                          >check_circle</span
                        >{{ feature }}
                      </li>
                    }
                  </ul>
                  <button
                    type="button"
                    class="w-full"
                    [class.odv-btn-primary]="featured || current"
                    [class.odv-btn-soft]="!featured && !current"
                    [disabled]="!isOwner() || price(plan) === null"
                    (click)="selectPlan(plan)"
                  >
                    @if (isOwner()) {
                      <span class="material-symbols-rounded" aria-hidden="true">{{
                        current ? 'autorenew' : 'shopping_cart_checkout'
                      }}</span>
                      {{ current ? 'Planı uzat' : 'Bu planı seç' }}
                    } @else {
                      Yalnız hesap sahibi değiştirebilir
                    }
                  </button>
                </article>
              }
            </div>
          } @else {
            <div class="odv-card p-10 text-center">
              <span class="material-symbols-rounded text-5xl text-slate-300" aria-hidden="true"
                >sell</span
              >
              <h3 class="mb-1 mt-3 text-lg font-black">Şu an satışta plan bulunmuyor</h3>
              <p class="m-0 text-sm text-slate-500">
                Abonelik fiyatları güncelleniyor olabilir. Biraz sonra yenileyin veya
                destek@odivon.com adresine yazın.
              </p>
            </div>
          }

          <div class="odv-card mt-5 p-5 sm:p-6">
            <h3 class="m-0 text-sm font-black uppercase tracking-wider text-slate-500">
              Tüm planlarda
            </h3>
            <ul class="mb-0 mt-4 grid gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4">
              @for (item of included; track item.text) {
                <li class="flex list-none items-start gap-3 text-sm font-semibold">
                  <span
                    class="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"
                    ><span class="material-symbols-rounded !text-lg" aria-hidden="true">{{
                      item.icon
                    }}</span></span
                  >{{ item.text }}
                </li>
              }
            </ul>
          </div>
        </section>

        <!-- History -->
        <section class="odv-card overflow-hidden" aria-labelledby="history-title">
          <div
            class="flex flex-col gap-1 border-b border-slate-200 p-5 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <h2 id="history-title" class="m-0 text-xl font-black">Ödeme ve makbuz geçmişi</h2>
              <p class="mb-0 mt-1 text-sm text-slate-500">
                Sunucu tarafından doğrulanmış abonelik ödemeleri.
              </p>
            </div>
            @if (history().length) {
              <span class="text-xs font-bold text-slate-400">{{ history().length }} ödeme</span>
            }
          </div>
          @if (history().length) {
            <div class="hidden overflow-x-auto md:block">
              <table class="w-full min-w-[760px]">
                <thead>
                  <tr>
                    <th class="odv-th">Makbuz</th>
                    <th class="odv-th">Plan</th>
                    <th class="odv-th">Dönem</th>
                    <th class="odv-th">Tutar</th>
                    <th class="odv-th">Ödeme tarihi</th>
                    <th class="odv-th">Ortam</th>
                  </tr>
                </thead>
                <tbody>
                  @for (payment of history(); track payment.id) {
                    <tr class="odv-row">
                      <td class="odv-td font-mono text-xs">{{ payment.receiptNo }}</td>
                      <td class="odv-td">
                        <strong>{{ planName(payment.planId) }}</strong
                        ><span class="block text-xs text-slate-500">{{
                          payment.billingCycle === 'yearly' ? 'Yıllık' : 'Aylık'
                        }}</span>
                      </td>
                      <td class="odv-td text-sm">
                        {{ payment.periodStartsAt | appDate: { relative: false } }} –
                        {{ payment.periodEndsAt | appDate: { relative: false } }}
                      </td>
                      <td class="odv-td font-bold">
                        {{
                          payment.amountKurus / 100
                            | currency: payment.currency : 'symbol-narrow' : '1.2-2' : 'tr-TR'
                        }}
                      </td>
                      <td class="odv-td text-sm">
                        {{ payment.paidAt | appDate: { withTime: true } }}
                      </td>
                      <td class="odv-td">
                        <span
                          [class]="
                            payment.mode === 'live' ? 'odv-badge-success' : 'odv-badge-warning'
                          "
                          >{{ payment.mode === 'live' ? 'Canlı' : 'Test' }}</span
                        >
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            <ul class="m-0 divide-y divide-slate-100 p-0 dark:divide-slate-800 md:hidden">
              @for (payment of history(); track payment.id) {
                <li class="list-none p-4">
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <strong class="block"
                        >{{ planName(payment.planId) }} ·
                        {{ payment.billingCycle === 'yearly' ? 'Yıllık' : 'Aylık' }}</strong
                      >
                      <span class="font-mono text-[11px] text-slate-500">{{
                        payment.receiptNo
                      }}</span>
                    </div>
                    <strong class="text-base">{{
                      payment.amountKurus / 100
                        | currency: payment.currency : 'symbol-narrow' : '1.2-2' : 'tr-TR'
                    }}</strong>
                  </div>
                  <div class="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{{ payment.paidAt | appDate: { withTime: true } }}</span>
                    <span
                      [class]="payment.mode === 'live' ? 'odv-badge-success' : 'odv-badge-warning'"
                      >{{ payment.mode === 'live' ? 'Canlı' : 'Test' }}</span
                    >
                  </div>
                </li>
              }
            </ul>
          } @else {
            <div class="p-10 text-center">
              <span class="material-symbols-rounded text-5xl text-slate-300" aria-hidden="true"
                >receipt_long</span
              >
              <p class="mb-0 mt-2 text-sm font-semibold text-slate-500">
                Henüz tamamlanmış bir ödeme yok. İlk ödemenizden sonra makbuzunuz burada görünür.
              </p>
            </div>
          }
        </section>

        <!-- FAQ -->
        <section class="grid gap-4 md:grid-cols-2" aria-label="Sık sorulan sorular">
          @for (item of faq; track item.q) {
            <details class="odv-card group p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary class="flex cursor-pointer list-none items-center justify-between gap-3">
                <strong class="text-sm">{{ item.q }}</strong>
                <span
                  class="material-symbols-rounded text-slate-400 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                  >expand_more</span
                >
              </summary>
              <p class="mb-0 mt-3 text-sm leading-6 text-slate-500">{{ item.a }}</p>
            </details>
          }
        </section>
      }
    </div>

    <!-- Checkout -->
    <app-slide-over
      [open]="drawerOpen()"
      [wide]="true"
      [dirty]="buyerForm().dirty()"
      [model]="buyer()"
      [submitting]="saving()"
      title="Güvenli ödeme"
      [description]="'Fatura bilgilerinizi girin; ödemeyi PayTR güvenli ödeme sayfasında tamamlayacaksınız.'"
      eyebrow="PAYTR · 3D SECURE"
      icon="credit_card"
      submitIcon="lock"
      [submitLabel]="payLabel()"
      submittingLabel="PayTR'ye yönlendiriliyor…"
      footerNote="Kart bilgileri yalnız PayTR sayfasında girilir"
      (closed)="drawerOpen.set(false)"
      (submitted)="checkout()"
    >
      @if (selectedPlan(); as plan) {
        <section
          class="overflow-hidden rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50 to-violet-50 dark:border-indigo-500/20 dark:from-indigo-950/40 dark:to-violet-950/30"
        >
          <div class="flex flex-wrap items-center justify-between gap-4 p-5">
            <div class="flex items-center gap-3">
              <span
                class="grid size-11 place-items-center rounded-xl bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-300"
                ><span class="material-symbols-rounded" aria-hidden="true">{{
                  planContent(plan.id).icon
                }}</span></span
              >
              <div>
                <span
                  class="text-[11px] font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-300"
                  >Sipariş özeti</span
                >
                <strong class="block text-lg">{{ plan.name }} planı</strong>
              </div>
            </div>
            <div class="odv-segment" role="group" aria-label="Ödeme dönemi">
              <button
                type="button"
                class="odv-segment-item"
                [attr.aria-pressed]="cycle() === 'monthly'"
                [disabled]="plan.monthly === null"
                (click)="cycle.set('monthly')"
              >
                Aylık</button
              ><button
                type="button"
                class="odv-segment-item"
                [attr.aria-pressed]="cycle() === 'yearly'"
                [disabled]="plan.yearly === null"
                (click)="cycle.set('yearly')"
              >
                Yıllık
              </button>
            </div>
          </div>
          <dl class="m-0 grid gap-px bg-indigo-200/50 text-sm dark:bg-indigo-500/10 sm:grid-cols-3">
            <div class="bg-white/80 p-4 dark:bg-slate-900/80">
              <dt class="text-xs font-semibold text-slate-500">Dönem</dt>
              <dd class="m-0 mt-1 font-bold">
                {{ cycle() === 'yearly' ? '12 ay' : '1 ay' }}
              </dd>
            </div>
            <div class="bg-white/80 p-4 dark:bg-slate-900/80">
              <dt class="text-xs font-semibold text-slate-500">Başlangıç</dt>
              <dd class="m-0 mt-1 font-bold">{{ periodStartLabel() }}</dd>
            </div>
            <div class="bg-white/80 p-4 dark:bg-slate-900/80">
              <dt class="text-xs font-semibold text-slate-500">Ödenecek tutar</dt>
              <dd class="m-0 mt-1 text-lg font-black text-indigo-700 dark:text-indigo-300">
                {{ price(plan) | currency: 'TRY' : 'symbol-narrow' : '1.2-2' : 'tr-TR' }}
              </dd>
            </div>
          </dl>
        </section>
      }
      @if (saveError()) {
        <div
          role="alert"
          class="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300"
        >
          <span class="material-symbols-rounded" aria-hidden="true">error</span>{{ saveError() }}
        </div>
      }
      <section class="odv-card p-5 sm:p-6">
        <h3 class="m-0 text-base font-black">Fatura ve kart sahibi bilgileri</h3>
        <p class="mb-0 mt-1 text-xs text-slate-500">
          Bu bilgiler makbuz ve PayTR ödeme kaydı için kullanılır. Kart numarası Odivon'a
          gönderilmez.
        </p>
        <div class="mt-5 grid gap-4 sm:grid-cols-2">
          @for (field of fields; track field.key) {
            <label [class]="field.wide ? 'sm:col-span-2' : ''">
              <span class="mb-1.5 block text-xs font-bold">{{ field.label }} *</span>
              @if (field.key === 'address') {
                <textarea
                  class="odv-input min-h-24"
                  autocomplete="street-address"
                  [formField]="buyerForm.address"
                ></textarea>
              } @else {
                <input
                  class="odv-input"
                  [type]="field.type ?? 'text'"
                  [attr.inputmode]="field.inputmode ?? null"
                  [attr.autocomplete]="field.autocomplete"
                  [attr.placeholder]="field.placeholder ?? null"
                  [formField]="buyerForm[field.key]"
                />
              }
              @if (buyerForm[field.key]().touched() && buyerForm[field.key]().errors().length) {
                <span class="mt-1 block text-xs font-semibold text-rose-600" role="alert">{{
                  buyerForm[field.key]().errors()[0].message ?? field.label + ' zorunludur.'
                }}</span>
              }
            </label>
          }
        </div>
      </section>
      <div
        class="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-5 text-slate-500 dark:border-slate-800 dark:bg-slate-900"
      >
        <span class="material-symbols-rounded text-emerald-600" aria-hidden="true"
          >verified_user</span
        >
        <span
          >“{{ payLabel() }}” düğmesine bastığınızda PayTR güvenli ödeme sayfasına
          yönlendirilirsiniz. Ödeme sonrasında bu uygulamaya geri dönersiniz; abonelik, ödeme PayTR
          tarafından doğrulandıktan sonra hesabınıza işlenir.</span
        >
      </div>
    </app-slide-over>

    @if (redirecting()) {
      <div
        class="fixed inset-0 z-[90] grid place-items-center bg-white/85 backdrop-blur-sm dark:bg-slate-950/85"
        role="status"
        aria-live="assertive"
      >
        <div class="text-center">
          <span
            class="mx-auto grid size-16 place-items-center rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-xl shadow-indigo-500/30"
            ><span class="material-symbols-rounded animate-spin !text-3xl" aria-hidden="true"
              >progress_activity</span
            ></span
          >
          <h2 class="mb-1 mt-5 text-xl font-black">PayTR güvenli ödemeye yönlendiriliyorsunuz</h2>
          <p class="m-0 text-sm text-slate-500">Lütfen sayfayı kapatmayın.</p>
        </div>
      </div>
    }
  `,
})
export class BillingPage {
  readonly auth = inject(AuthStore);
  private readonly api = inject(BillingApi);
  private readonly dialogs = inject(DialogService);
  readonly included = INCLUDED_IN_ALL;
  readonly planContent = planContent;
  readonly plans = signal<SaasPlan[]>([]);
  readonly status = signal<BillingStatus | null>(null);
  readonly history = signal<PaymentRecord[]>([]);
  readonly entitlements = signal<FgasEntitlements | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly cycle = signal<Cycle>('yearly');
  readonly drawerOpen = signal(false);
  readonly selectedPlan = signal<SaasPlan | null>(null);
  readonly saving = signal(false);
  readonly redirecting = signal(false);
  readonly saveError = signal('');
  readonly isOwner = computed(() => this.auth.session()?.role === 'owner');
  readonly recommended = computed(() => recommendedPlanId(this.plans().map((plan) => plan.id)));
  readonly currentPlan = computed(() => {
    const state = this.status();
    if (!state || state.membershipStatus !== 'active') return null;
    return this.plans().find((plan) => plan.id === this.entitlements()?.planId) ?? null;
  });
  readonly bestSaving = computed(() => {
    const percents = this.plans()
      .map((plan) => yearlySaving(plan.monthly, plan.yearly)?.percent ?? 0)
      .filter((value) => value > 0);
    return percents.length ? Math.max(...percents) : null;
  });
  readonly meters = computed(() => {
    const access = this.entitlements();
    if (!access) return [];
    const make = (label: string, icon: string, used: number, max: number | null) => {
      const exact = max ? Math.min(100, (used / max) * 100) : 0;
      const percent = Math.round(exact);
      const shown = max === null ? (used ? 8 : 0) : used ? Math.max(2, exact) : 0;
      const n = (value: number) => new Intl.NumberFormat('tr-TR').format(value);
      const tight = max !== null && percent >= 80;
      return {
        label,
        icon,
        used,
        max,
        percent: shown,
        usedLabel: n(used),
        maxLabel: max === null ? 'Sınırsız' : n(max),
        iconClass: tight
          ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300'
          : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300',
        barClass: tight
          ? 'bg-gradient-to-r from-amber-400 to-rose-500'
          : 'bg-gradient-to-r from-indigo-500 to-violet-500',
        note:
          max === null
            ? 'Bu planda sınır yok'
            : tight
              ? `%${percent} dolu · üst plana geçmeyi düşünün`
              : `${used && percent < 1 ? "%1'den az" : '%' + percent} kullanılıyor · ${n(Math.max(0, max - used))} kaldı`,
        noteClass: tight ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500',
      };
    };
    return [
      make('Ekipman', 'precision_manufacturing', access.usage.equipment, access.maxEquipment),
      make('Operasyon', 'fact_check', access.usage.operations, access.maxOperations),
      make('Kullanıcı', 'group', access.usage.users, access.maxUsers),
    ];
  });
  readonly payLabel = computed(() => {
    const plan = this.selectedPlan();
    const amount = plan ? this.price(plan) : null;
    if (amount === null) return 'PayTR ile öde';
    const formatted = new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      maximumFractionDigits: 0,
    }).format(amount);
    return `${formatted} öde`;
  });
  readonly periodStartLabel = computed(() => {
    const state = this.status();
    const end = state?.subscriptionEndsAt;
    if (state?.membershipStatus === 'active' && end && daysFromToday(end) > 0) {
      return new AppDatePipe().transform(end, { relative: false }) + ' sonrası';
    }
    return 'Ödeme onaylanınca';
  });

  readonly fields: readonly {
    key: Exclude<keyof BuyerDraft, 'country'>;
    label: string;
    autocomplete: string;
    type?: string;
    inputmode?: string;
    placeholder?: string;
    wide?: boolean;
  }[] = [
    { key: 'name', label: 'Ad', autocomplete: 'given-name' },
    { key: 'surname', label: 'Soyad', autocomplete: 'family-name' },
    {
      key: 'identityNumber',
      label: 'T.C. kimlik no',
      autocomplete: 'off',
      inputmode: 'numeric',
      placeholder: '11 haneli',
    },
    { key: 'email', label: 'E-posta', autocomplete: 'email', type: 'email', inputmode: 'email' },
    {
      key: 'gsmNumber',
      label: 'Cep telefonu',
      autocomplete: 'tel',
      type: 'tel',
      inputmode: 'tel',
      placeholder: '05XX XXX XX XX',
    },
    { key: 'city', label: 'Şehir', autocomplete: 'address-level2' },
    { key: 'address', label: 'Fatura adresi', autocomplete: 'street-address', wide: true },
  ];

  readonly faq = [
    {
      q: 'Ödeme nasıl alınıyor?',
      a: 'Ödemeler PayTR güvenli ödeme sayfasında 3D Secure ile alınır. Kart bilgileriniz Odivon sunucularına ulaşmaz; Odivon yalnız PayTR’nin imzalı ödeme sonucunu doğrular.',
    },
    {
      q: 'Abonelik otomatik yenileniyor mu?',
      a: 'Hayır. Kartınızdan otomatik çekim yapılmaz. Dönem sonu yaklaştığında bu sayfadan planınızı uzatabilirsiniz.',
    },
    {
      q: 'Erken uzatırsam kalan sürem ne olur?',
      a: 'Aktif aboneliğiniz varken yaptığınız ödeme, mevcut bitiş tarihinin ardına eklenir; kalan günleriniz kaybolmaz.',
    },
    {
      q: 'Makbuzumu nereden alırım?',
      a: 'Doğrulanan her ödeme makbuz numarasıyla yukarıdaki ödeme geçmişine eklenir. Fatura talepleriniz için destek@odivon.com adresine yazabilirsiniz.',
    },
  ];

  readonly buyer = signal<BuyerDraft>(this.emptyBuyer());
  readonly buyerForm = form(this.buyer, (p) => {
    required(p.name, { message: 'Ad zorunludur.' });
    required(p.surname, { message: 'Soyad zorunludur.' });
    required(p.identityNumber, { message: 'T.C. kimlik no zorunludur.' });
    validate(p.identityNumber, ({ value }) =>
      !value() || validIdentityNumber(value())
        ? undefined
        : { kind: 'identity', message: 'Geçerli bir 11 haneli T.C. kimlik no girin.' },
    );
    required(p.email, { message: 'E-posta zorunludur.' });
    email(p.email, { message: 'Geçerli bir e-posta adresi girin.' });
    required(p.gsmNumber, { message: 'Cep telefonu zorunludur.' });
    validate(p.gsmNumber, ({ value }) =>
      !value() || /^0?5\d{9}$/.test(normalizePhone(value()))
        ? undefined
        : { kind: 'phone', message: 'Cep telefonunu 05XX XXX XX XX biçiminde girin.' },
    );
    required(p.city, { message: 'Şehir zorunludur.' });
    required(p.address, { message: 'Fatura adresi zorunludur.' });
    minLength(p.address, 10, { message: 'Adresi mahalle, sokak ve ilçe ile girin.' });
  });

  constructor() {
    void this.load();
  }

  async load() {
    this.loading.set(true);
    this.error.set('');
    try {
      const [plans, status, history, entitlements] = await Promise.all([
        this.api.plans(),
        this.api.status(),
        this.api.history(),
        // Product data (and so entitlements) answer 402 once access ends; plans must still load.
        this.api.entitlements().catch(() => null),
      ]);
      this.plans.set(plans);
      this.status.set(status);
      this.history.set(history);
      this.entitlements.set(entitlements);
      // Show yearly when it is sold for any plan, else monthly.
      if (!plans.some((plan) => plan.yearly !== null)) this.cycle.set('monthly');
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Abonelik verileri alınamadı.');
    } finally {
      this.loading.set(false);
    }
  }

  price(plan: SaasPlan): number | null {
    return this.cycle() === 'monthly' ? plan.monthly : plan.yearly;
  }

  planSaving(plan: SaasPlan) {
    return yearlySaving(plan.monthly, plan.yearly);
  }

  isCurrent(plan: SaasPlan): boolean {
    return this.status()?.membershipStatus === 'active' && this.entitlements()?.planId === plan.id;
  }

  planName(id: string): string {
    return this.plans().find((plan) => plan.id === id)?.name ?? id;
  }

  selectPlan(plan: SaasPlan) {
    if (this.price(plan) === null) return;
    this.selectedPlan.set(plan);
    this.saveError.set('');
    this.drawerOpen.set(true);
  }

  checkout() {
    submit(this.buyerForm, async () => {
      const plan = this.selectedPlan();
      if (!plan || this.price(plan) === null) return;
      this.saving.set(true);
      this.saveError.set('');
      try {
        const draft = this.buyer();
        const url = await this.api.checkout(plan.id, this.cycle(), {
          ...draft,
          name: draft.name.trim(),
          surname: draft.surname.trim(),
          email: draft.email.trim(),
          city: draft.city.trim(),
          address: draft.address.trim(),
          gsmNumber: normalizePhone(draft.gsmNumber),
        });
        this.redirecting.set(true);
        window.location.assign(url);
      } catch (e) {
        this.saveError.set(
          e instanceof Error ? this.checkoutMessage(e.message) : 'Ödeme başlatılamadı.',
        );
        this.saving.set(false);
      }
    });
  }

  statusLabel(state: BillingStatus) {
    return state.inGrace
      ? 'EK SÜRE'
      : state.membershipStatus === 'active'
        ? 'AKTİF ABONELİK'
        : state.membershipStatus === 'trial'
          ? 'ÜCRETSİZ DENEME'
          : 'ERİŞİM SONA ERDİ';
  }

  statusBadge(state: BillingStatus) {
    return state.inGrace || state.membershipStatus === 'expired'
      ? 'odv-badge-danger'
      : state.membershipStatus === 'active'
        ? 'odv-badge-success'
        : 'odv-badge-warning';
  }

  headline(state: BillingStatus): string {
    if (state.membershipStatus === 'expired' && !state.inGrace) return 'Erişiminiz sona erdi';
    if (state.inGrace) return `Ek sürede · ${state.graceDays} gün`;
    if (state.daysLeft === null) return 'Hesabınız kullanıma hazır';
    if (state.daysLeft <= 0) return 'Bugün sona eriyor';
    return `${state.daysLeft} gün kaldı`;
  }

  subline(state: BillingStatus): string {
    const date = state.subscriptionEndsAt
      ? new AppDatePipe().transform(state.subscriptionEndsAt, { relative: false })
      : null;
    if (state.inGrace)
      return 'Ödeme yapılmadı; kayıtlarınız korunuyor. Ek süre bitmeden planınızı uzatarak kesintiyi önleyin.';
    if (state.membershipStatus === 'expired')
      return 'Kayıtlarınız silinmedi. Bir plan seçip ödeme yaptığınızda kaldığınız yerden devam edersiniz.';
    if (state.membershipStatus === 'trial')
      return date
        ? `Ücretsiz deneme ${date} tarihinde bitiyor. Deneme süresince Profesyonel plan özelliklerini kullanıyorsunuz.`
        : `${TRIAL_DAYS} günlük deneme süresinde tüm F-Gas özelliklerini değerlendirebilirsiniz.`;
    return date
      ? `Mevcut erişim döneminiz ${date} tarihinde sona erer. Erken uzatmada kalan günleriniz korunur.`
      : 'Aboneliğiniz aktif.';
  }

  /** Share of the current access period still left, for the progress bar (trial: 14 days). */
  accessProgress(state: BillingStatus): number | null {
    if (state.daysLeft === null || !state.subscriptionEndsAt || state.inGrace) return null;
    const total =
      state.membershipStatus === 'trial'
        ? TRIAL_DAYS
        : this.history()[0]?.billingCycle === 'monthly'
          ? 31
          : 365;
    return Math.max(4, Math.min(100, Math.round((state.daysLeft / total) * 100)));
  }

  private checkoutMessage(message: string): string {
    if (/not available yet/i.test(message))
      return 'Online ödeme şu an kullanılamıyor. Lütfen biraz sonra tekrar deneyin veya destek@odivon.com adresine yazın.';
    if (/already being processed/i.test(message))
      return 'Bu sipariş için bir ödeme işlemi zaten başlatıldı. Birkaç saniye sonra tekrar deneyin.';
    if (/PayTR/i.test(message))
      return 'PayTR ödeme sayfası şu an açılamadı. Lütfen tekrar deneyin.';
    return message;
  }

  private emptyBuyer(): BuyerDraft {
    const session = this.auth.session();
    const [name = '', ...rest] = (session?.name ?? '').trim().split(/\s+/);
    return {
      name,
      surname: rest.join(' '),
      identityNumber: '',
      email: session?.email ?? '',
      gsmNumber: '',
      address: '',
      city: '',
      country: 'Turkey',
    };
  }
}
