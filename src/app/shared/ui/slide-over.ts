import {
  Component,
  ElementRef,
  computed,
  effect,
  signal,
  inject,
  input,
  output,
  untracked,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n';
import { DialogService } from './dialog';
import { OverlayStack, focusableIn, trapTab } from './overlay-stack';

let nextId = 0;

/**
 * Create / edit drawer. Escape and the backdrop close it (asking first when the form is dirty),
 * focus moves to the first field and back to the opener, and the page behind does not scroll.
 * Full width on phones, a side panel from `sm` up.
 */
@Component({
  selector: 'app-slide-over',
  imports: [TranslatePipe],
  host: { '(document:keydown.escape)': 'escape()' },
  template: `
    @if (open()) {
      <div
        class="odv-backdrop fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-[3px]"
        (click)="requestClose()"
      ></div>
      <section
        #panel
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="titleId"
        [attr.aria-busy]="submitting()"
        tabindex="-1"
        (keydown)="trapFocus($event)"
        class="odv-drawer fixed inset-y-0 end-0 z-50 flex w-full flex-col overflow-hidden border-s border-slate-200 bg-white shadow-[0_0_80px_rgba(15,23,42,.28)] outline-none dark:border-slate-800 dark:bg-slate-900"
        [class]="wide() ? 'sm:max-w-3xl' : 'sm:max-w-lg'"
      >
        <div class="h-1 shrink-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400"></div>
        <header
          class="shrink-0 border-b border-slate-200 bg-gradient-to-b from-indigo-50/80 to-white px-5 py-4 dark:border-slate-800 dark:from-indigo-950/30 dark:to-slate-900 sm:px-8 sm:py-5"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex min-w-0 items-start gap-3">
              <span
                class="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25"
                aria-hidden="true"
              >
                <span class="material-symbols-rounded">{{ icon() }}</span>
              </span>
              <div class="min-w-0">
                <div
                  class="mb-1 text-[10px] font-extrabold uppercase tracking-[.18em] text-indigo-600 dark:text-indigo-300"
                >
                  {{ eyebrow() }}
                </div>
                <h2
                  [id]="titleId"
                  class="m-0 truncate text-lg font-black tracking-tight text-slate-950 dark:text-white sm:text-xl"
                >
                  {{ title() }}
                </h2>
                @if (description()) {
                  <p
                    class="mb-0 mt-1 max-w-xl text-xs leading-5 text-slate-500 dark:text-slate-400"
                  >
                    {{ description() }}
                  </p>
                }
              </div>
            </div>
            <button
              type="button"
              (click)="requestClose()"
              class="odv-icon-btn shrink-0"
              [disabled]="submitting()"
              aria-label="Kapat"
              title="Kapat (Esc)"
            >
              <span class="material-symbols-rounded">close</span>
            </button>
          </div>
        </header>
        <form class="flex min-h-0 flex-1 flex-col" novalidate (submit)="submit($event)">
          <div
            class="custom-scroll flex-1 space-y-5 overflow-y-auto overscroll-contain bg-slate-50/60 p-4 dark:bg-slate-950/30 sm:space-y-6 sm:p-8"
          >
            <ng-content />
          </div>
          <footer
            class="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 pb-[max(.75rem,env(safe-area-inset-bottom))] dark:border-slate-800 dark:bg-slate-900 sm:px-8 sm:py-4"
          >
            <span
              class="hidden items-center gap-1.5 text-[11px] font-semibold text-slate-400 sm:inline-flex"
            >
              <span class="material-symbols-rounded !text-base" aria-hidden="true">lock</span
              >{{ footerNote() }}
            </span>
            <div class="flex w-full items-center gap-3 sm:ms-auto sm:w-auto">
              <button
                type="button"
                class="odv-btn-ghost flex-1 sm:flex-none"
                [disabled]="submitting()"
                (click)="requestClose()"
              >
                {{ 'common.cancel' | t }}
              </button>
              <button
                type="submit"
                class="odv-btn-primary flex-[2] sm:min-w-36 sm:flex-none"
                [disabled]="submitting()"
              >
                <span
                  class="material-symbols-rounded"
                  [class.animate-spin]="submitting()"
                  aria-hidden="true"
                  >{{ submitting() ? 'progress_activity' : submitIcon() }}</span
                >{{ submitting() ? submittingLabel() : submitLabel() }}
              </button>
            </div>
          </footer>
        </form>
      </section>
    }
  `,
})
export class SlideOver {
  readonly open = input(false);
  readonly title = input.required<string>();
  readonly description = input('');
  readonly eyebrow = input('Kayıt Yönetimi');
  readonly icon = input('edit_note');
  readonly dirty = input(false);
  /**
   * The form model. When given, the drawer counts as changed only when the model differs from
   * what it was on open (date inputs can mark a signal form dirty without a user edit).
   */
  readonly model = input<unknown>(undefined);
  private readonly snapshot = signal<string | null>(null);
  readonly changed = computed(() => {
    const initial = this.snapshot();
    if (initial === null || this.model() === undefined) return this.dirty();
    return JSON.stringify(this.model()) !== initial;
  });
  readonly wide = input(false);
  readonly submitting = input(false);
  readonly submitLabel = input('Kaydet');
  readonly submitIcon = input('check');
  readonly submittingLabel = input('Kaydediliyor…');
  readonly footerNote = input('Değişiklikler güvenli bağlantıyla kaydedilir');
  readonly closed = output<void>();
  readonly submitted = output<void>();
  readonly titleId = `odv-drawer-title-${++nextId}`;
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private readonly stack = inject(OverlayStack);
  private readonly dialogs = inject(DialogService);
  private opener: HTMLElement | null = null;
  private layer: symbol | null = null;
  private confirming = false;

  constructor() {
    effect((onCleanup) => {
      if (!this.open()) return;
      untracked(() => {
        const model = this.model();
        this.snapshot.set(model === undefined ? null : JSON.stringify(model));
      });
      this.opener = document.activeElement as HTMLElement | null;
      const layer = this.stack.open();
      this.layer = layer;
      // First field gets focus once the content is rendered; else the panel itself.
      const timer = setTimeout(() => {
        const root = this.panel()?.nativeElement;
        if (!root) return;
        const field = focusableIn(root).find((node) =>
          node.matches('input:not([type=checkbox]):not([type=radio]),select,textarea'),
        );
        (field ?? root).focus({ preventScroll: true });
      }, 60);
      onCleanup(() => {
        clearTimeout(timer);
        this.stack.close(layer);
        if (this.layer === layer) this.layer = null;
      });
    });
  }

  escape(): void {
    if (this.open() && this.stack.isTop(this.layer)) void this.requestClose();
  }

  async requestClose(): Promise<void> {
    if (this.submitting() || this.confirming) return;
    if (this.changed()) {
      this.confirming = true;
      const leave = await this.dialogs.confirm({
        title: 'Kaydedilmemiş değişiklikler',
        text: 'Yaptığınız değişiklikler kaybolacak. Çıkmak istediğinize emin misiniz?',
        tone: 'danger',
        confirmText: 'Kaydetmeden çık',
        cancelText: 'Düzenlemeye dön',
      });
      this.confirming = false;
      if (!leave) return;
    }
    this.closed.emit();
    const opener = this.opener;
    queueMicrotask(() => opener?.focus?.());
  }

  trapFocus(event: Event): void {
    trapTab(event as KeyboardEvent, this.panel()?.nativeElement);
  }

  submit(event: Event): void {
    event.preventDefault();
    if (!this.submitting()) this.submitted.emit();
  }
}
