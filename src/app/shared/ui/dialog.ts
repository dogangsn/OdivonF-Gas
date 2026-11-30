import {
  Component,
  ElementRef,
  Injectable,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { OverlayStack, trapTab } from './overlay-stack';

export type DialogTone = 'primary' | 'danger' | 'success' | 'warning' | 'info';

export interface DialogOptions {
  readonly title: string;
  readonly text?: string;
  readonly tone?: DialogTone;
  readonly icon?: string;
  readonly confirmText?: string;
  /** Omit for an information dialog with a single button. */
  readonly cancelText?: string;
}

interface OpenDialog extends DialogOptions {
  readonly resolve: (confirmed: boolean) => void;
}

export interface Toast {
  readonly id: number;
  readonly text: string;
  readonly tone: DialogTone;
}

const ICONS: Record<DialogTone, string> = {
  primary: 'help',
  danger: 'warning',
  success: 'check_circle',
  warning: 'error',
  info: 'info',
};

/** App-wide confirmation dialogs and toasts, rendered once by `<app-dialog-host>`. */
@Injectable({ providedIn: 'root' })
export class DialogService {
  readonly current = signal<OpenDialog | null>(null);
  readonly toasts = signal<readonly Toast[]>([]);
  private queue: OpenDialog[] = [];
  private toastId = 0;

  /** Resolves true when the user confirms; Escape, backdrop and cancel resolve false. */
  confirm(options: DialogOptions): Promise<boolean> {
    return new Promise((resolve) => {
      const dialog: OpenDialog = {
        tone: 'primary',
        confirmText: 'Onayla',
        cancelText: 'Vazgeç',
        ...options,
        resolve,
      };
      if (this.current()) this.queue.push(dialog);
      else this.current.set(dialog);
    });
  }

  /** A message with one button, e.g. an error that needs attention. */
  async alert(options: Omit<DialogOptions, 'cancelText'>): Promise<void> {
    await this.confirm({ confirmText: 'Tamam', ...options, cancelText: undefined });
  }

  /** Short non-blocking notice in the corner. */
  toast(text: string, tone: DialogTone = 'success'): void {
    const id = ++this.toastId;
    this.toasts.update((list) => [...list.slice(-2), { id, text, tone }]);
    setTimeout(() => this.dismissToast(id), 4200);
  }

  dismissToast(id: number): void {
    this.toasts.update((list) => list.filter((toast) => toast.id !== id));
  }

  settle(confirmed: boolean): void {
    const dialog = this.current();
    if (!dialog) return;
    dialog.resolve(confirmed);
    this.current.set(this.queue.shift() ?? null);
  }
}

@Component({
  selector: 'app-dialog-host',
  host: { '(document:keydown.escape)': 'escape()' },
  template: `
    @if (dialogs.current(); as dialog) {
      <div
        class="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4"
        role="presentation"
      >
        <div
          class="odv-backdrop absolute inset-0 bg-slate-950/55 backdrop-blur-[3px]"
          (click)="dialogs.settle(false)"
        ></div>
        <section
          #panel
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="odv-dialog-title"
          [attr.aria-describedby]="dialog.text ? 'odv-dialog-text' : null"
          tabindex="-1"
          (keydown)="trap($event)"
          class="odv-dialog relative w-full rounded-t-3xl border border-slate-200/80 bg-white p-6 shadow-2xl outline-none dark:border-slate-800 dark:bg-slate-900 sm:max-w-md sm:rounded-3xl sm:p-7"
        >
          <div
            class="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-200 dark:bg-slate-700 sm:hidden"
          ></div>
          <div class="flex items-start gap-4">
            <span
              class="grid size-12 shrink-0 place-items-center rounded-2xl"
              [class]="toneClass(dialog.tone ?? 'primary')"
              aria-hidden="true"
              ><span class="material-symbols-rounded !text-[26px]">{{
                dialog.icon ?? icons[dialog.tone ?? 'primary']
              }}</span></span
            >
            <div class="min-w-0 pt-0.5">
              <h2
                id="odv-dialog-title"
                class="m-0 text-lg font-black tracking-tight text-slate-950 dark:text-white"
              >
                {{ dialog.title }}
              </h2>
              @if (dialog.text) {
                <p
                  id="odv-dialog-text"
                  class="mb-0 mt-1.5 text-sm leading-6 text-slate-500 dark:text-slate-400"
                >
                  {{ dialog.text }}
                </p>
              }
            </div>
          </div>
          <div class="mt-7 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            @if (dialog.cancelText) {
              <button type="button" class="odv-btn-ghost" (click)="dialogs.settle(false)">
                {{ dialog.cancelText }}
              </button>
            }
            <button
              type="button"
              data-autofocus
              [class]="dialog.tone === 'danger' ? 'odv-btn-danger' : 'odv-btn-primary'"
              (click)="dialogs.settle(true)"
            >
              {{ dialog.confirmText }}
            </button>
          </div>
        </section>
      </div>
    }
    <div
      class="pointer-events-none fixed inset-x-0 bottom-4 z-[85] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:end-6 sm:bottom-6 sm:items-end"
      aria-live="polite"
    >
      @for (toast of dialogs.toasts(); track toast.id) {
        <div
          class="odv-toast pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 text-sm font-semibold text-slate-800 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-100"
          role="status"
        >
          <span
            class="grid size-8 shrink-0 place-items-center rounded-xl"
            [class]="toneClass(toast.tone)"
            aria-hidden="true"
            ><span class="material-symbols-rounded !text-lg">{{ icons[toast.tone] }}</span></span
          >
          <span class="min-w-0 flex-1">{{ toast.text }}</span>
          <button
            type="button"
            class="odv-icon-btn !size-8"
            aria-label="Bildirimi kapat"
            (click)="dialogs.dismissToast(toast.id)"
          >
            <span class="material-symbols-rounded !text-lg">close</span>
          </button>
        </div>
      }
    </div>
  `,
})
export class DialogHost {
  readonly dialogs = inject(DialogService);
  readonly icons = ICONS;
  private readonly stack = inject(OverlayStack);
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private layer: symbol | null = null;
  private opener: HTMLElement | null = null;

  constructor() {
    effect(() => {
      const open = Boolean(this.dialogs.current());
      if (open && !this.layer) {
        this.opener = document.activeElement as HTMLElement | null;
        this.layer = this.stack.open();
      } else if (!open && this.layer) {
        this.stack.close(this.layer);
        this.layer = null;
        const opener = this.opener;
        queueMicrotask(() => opener?.focus?.());
      }
      if (open) {
        // Each dialog (also a queued one) starts on its main button.
        setTimeout(() => {
          const root = this.panel()?.nativeElement;
          (root?.querySelector<HTMLElement>('[data-autofocus]') ?? root)?.focus();
        });
      }
    });
  }

  escape(): void {
    if (this.dialogs.current() && this.stack.isTop(this.layer)) this.dialogs.settle(false);
  }

  trap(event: KeyboardEvent): void {
    trapTab(event, this.panel()?.nativeElement);
  }

  toneClass(tone: DialogTone): string {
    return {
      primary: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300',
      danger: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300',
      success: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
      warning: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
      info: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300',
    }[tone];
  }
}
