import { Component, computed, input } from '@angular/core';

/** Placeholder rows shaped like a data table while a list loads. */
@Component({
  selector: 'app-skeleton-table',
  template: `
    <div role="status" aria-live="polite" class="divide-y divide-slate-100 dark:divide-slate-800">
      <span class="sr-only">{{ label() }}</span>
      <div class="hidden gap-6 bg-slate-50/80 px-5 py-3.5 dark:bg-slate-800/40 md:flex">
        @for (col of columnList(); track col) {
          <div class="odv-skeleton h-3" [style.flex]="col === 0 ? 2 : 1"></div>
        }
      </div>
      @for (row of rowList(); track row) {
        <div class="flex items-center gap-6 px-5 py-4" [style.opacity]="1 - row * 0.12">
          <div class="flex flex-[2] items-center gap-3">
            <div class="odv-skeleton size-10 shrink-0 !rounded-xl"></div>
            <div class="flex-1 space-y-2">
              <div class="odv-skeleton h-3.5 w-3/4"></div>
              <div class="odv-skeleton h-3 w-1/2"></div>
            </div>
          </div>
          @for (col of columnList().slice(1); track col) {
            <div class="hidden flex-1 md:block">
              <div class="odv-skeleton h-3.5" [style.width.%]="55 + ((row + col) % 3) * 15"></div>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class SkeletonTable {
  readonly rows = input(5);
  readonly columns = input(5);
  readonly label = input('Kayıtlar yükleniyor…');
  readonly rowList = computed(() => Array.from({ length: this.rows() }, (_, i) => i));
  readonly columnList = computed(() => Array.from({ length: this.columns() }, (_, i) => i));
}

/** Placeholder cards (KPI tiles, plan cards) while their data loads. */
@Component({
  selector: 'app-skeleton-cards',
  template: `
    <div role="status" class="grid gap-5" [class]="gridClass()">
      <span class="sr-only">Yükleniyor…</span>
      @for (card of cardList(); track card) {
        <div class="odv-card p-6" [style.min-height.px]="height()">
          <div class="flex items-center justify-between">
            <div class="odv-skeleton h-3 w-24"></div>
            <div class="odv-skeleton size-10 !rounded-xl"></div>
          </div>
          <div class="odv-skeleton mt-5 h-9 w-20"></div>
          <div class="odv-skeleton mt-3 h-3 w-32"></div>
          @if (height() > 200) {
            <div class="mt-6 space-y-3">
              <div class="odv-skeleton h-3 w-full"></div>
              <div class="odv-skeleton h-3 w-5/6"></div>
              <div class="odv-skeleton h-3 w-4/6"></div>
            </div>
            <div class="odv-skeleton mt-8 h-11 w-full !rounded-xl"></div>
          }
        </div>
      }
    </div>
  `,
})
export class SkeletonCards {
  readonly count = input(4);
  readonly height = input(150);
  readonly gridClass = input('sm:grid-cols-2 xl:grid-cols-4');
  readonly cardList = computed(() => Array.from({ length: this.count() }, (_, i) => i));
}
