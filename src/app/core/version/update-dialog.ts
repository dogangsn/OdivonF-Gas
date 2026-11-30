import { Component, ElementRef, computed, effect, inject, viewChild } from '@angular/core';
import { I18nStore, TranslatePipe } from '../i18n/i18n';
import { OverlayStack, trapTab } from '../../shared/ui/overlay-stack';
import { VersionStore } from './version-store';

const DATE = new Intl.DateTimeFormat('tr-TR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

/** "New version ready": current → new version number, what changed, update or snooze. */
@Component({
  selector: 'app-update-dialog',
  imports: [TranslatePipe],
  host: { '(document:keydown.escape)': 'escape()' },
  template: `
    @if (versions.showDialog()) {
      <div class="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-4">
        <div class="odv-backdrop absolute inset-0 bg-slate-950/60 backdrop-blur-[3px]"></div>
        <section
          #panel
          role="dialog"
          aria-modal="true"
          aria-labelledby="update-title"
          aria-describedby="update-body"
          tabindex="-1"
          (keydown)="trap($event)"
          class="odv-dialog relative w-full overflow-hidden rounded-t-3xl border border-slate-200/80 bg-white shadow-2xl outline-none dark:border-slate-800 dark:bg-slate-900 sm:max-w-lg sm:rounded-3xl"
        >
          <header
            class="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-800 px-6 pb-6 pt-7 text-white sm:px-8"
          >
            <div
              class="pointer-events-none absolute -end-16 -top-20 size-56 rounded-full bg-white/10 blur-2xl"
            ></div>
            <div class="relative flex items-start gap-4">
              <span
                class="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur"
                aria-hidden="true"
                ><span class="material-symbols-rounded !text-[26px]">rocket_launch</span></span
              >
              <div class="min-w-0">
                <h2 id="update-title" class="m-0 text-xl font-black tracking-tight">
                  {{ 'update.title' | t }}
                </h2>
                <p id="update-body" class="mb-0 mt-1 text-sm leading-5 text-indigo-100">
                  {{ (versions.forced() ? 'update.forced' : 'update.body') | t }}
                </p>
              </div>
            </div>
            <div
              class="relative mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3"
              aria-label="Sürüm geçişi"
            >
              <div class="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                <span
                  class="block text-[10px] font-bold uppercase tracking-wider text-indigo-200"
                  >{{ 'update.current' | t }}</span
                >
                <strong class="mt-0.5 block text-xl font-black tabular-nums tracking-tight"
                  >v{{ versions.current.version }}</strong
                >
                <span class="block truncate font-mono text-[10px] text-indigo-200"
                  >{{ 'update.build' | t }} {{ versions.current.commit }}</span
                >
              </div>
              <span
                class="material-symbols-rounded directional-icon text-indigo-200"
                aria-hidden="true"
                >arrow_forward</span
              >
              <div
                class="rounded-2xl bg-white px-4 py-3 text-indigo-950 shadow-lg shadow-indigo-950/20"
              >
                <span
                  class="block text-[10px] font-bold uppercase tracking-wider text-indigo-500"
                  >{{ 'update.latest' | t }}</span
                >
                <strong class="mt-0.5 block text-xl font-black tabular-nums tracking-tight"
                  >v{{ latestVersion() }}</strong
                >
                <span class="block truncate font-mono text-[10px] text-slate-500">{{
                  releaseDate() || ('update.build' | t) + ' ' + (versions.remote()?.commit ?? '')
                }}</span>
              </div>
            </div>
          </header>

          <div class="custom-scroll max-h-[45vh] overflow-y-auto px-6 py-5 sm:px-8">
            <h3 class="m-0 text-xs font-black uppercase tracking-wider text-slate-500">
              {{ 'update.whatsNew' | t }}
            </h3>
            @if (releases().length) {
              <div class="mt-3 space-y-4">
                @for (release of releases(); track release.version) {
                  <div>
                    @if (releases().length > 1) {
                      <div class="mb-2 flex items-center gap-2">
                        <span
                          class="rounded-full bg-indigo-50 px-2 py-0.5 tabular-nums text-[11px] font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                          >v{{ release.version }}</span
                        >
                        @if (release.date) {
                          <span class="text-[11px] font-semibold text-slate-400">{{
                            formatDate(release.date)
                          }}</span>
                        }
                      </div>
                    }
                    <ul class="m-0 space-y-2 p-0">
                      @for (note of release.notes; track note) {
                        <li
                          class="flex list-none items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <span
                            class="material-symbols-rounded mt-px !text-lg text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                            >check_circle</span
                          >{{ note }}
                        </li>
                      }
                    </ul>
                  </div>
                }
              </div>
            } @else {
              <p class="mb-0 mt-3 text-sm text-slate-500">{{ 'update.noNotes' | t }}</p>
            }
          </div>

          <footer
            class="flex flex-col-reverse gap-2.5 border-t border-slate-100 px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] dark:border-slate-800 sm:flex-row sm:justify-end sm:px-8"
          >
            @if (!versions.forced()) {
              <button
                type="button"
                class="odv-btn-ghost"
                [disabled]="versions.updating()"
                (click)="versions.snooze()"
              >
                {{ 'update.later' | t }}
              </button>
            }
            <button
              type="button"
              data-autofocus
              class="odv-btn-primary sm:min-w-44"
              [disabled]="versions.updating()"
              (click)="versions.applyUpdate()"
            >
              <span
                class="material-symbols-rounded"
                [class.animate-spin]="versions.updating()"
                aria-hidden="true"
                >{{ versions.updating() ? 'progress_activity' : 'system_update_alt' }}</span
              >{{ (versions.updating() ? 'update.updating' : 'update.action') | t }}
            </button>
          </footer>
        </section>
      </div>
    }
  `,
})
export class UpdateDialog {
  readonly versions = inject(VersionStore);
  private readonly i18n = inject(I18nStore);
  private readonly stack = inject(OverlayStack);
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private layer: symbol | null = null;

  readonly latestVersion = computed(
    () => this.versions.remote()?.version ?? this.versions.current.version,
  );
  readonly releaseDate = computed(() => {
    // Same version number (a deploy without a bump): the build tells the two apart.
    if (this.latestVersion() === this.versions.current.version) return '';
    const date = this.versions.remote()?.releasedAt;
    return date ? this.formatDate(date) : '';
  });
  /** Notes of the releases being installed, in the user's language (Turkish as fallback). */
  readonly releases = computed(() => {
    const lang = this.i18n.currentLang();
    return this.versions
      .pending()
      .map((release) => ({
        version: release.version,
        date: release.date,
        notes: release.notes?.[lang] ?? release.notes?.['tr'] ?? [],
      }))
      .filter((release) => release.notes.length);
  });

  constructor() {
    effect(() => {
      const open = this.versions.showDialog();
      if (open && !this.layer) {
        this.layer = this.stack.open();
        setTimeout(() =>
          this.panel()?.nativeElement.querySelector<HTMLElement>('[data-autofocus]')?.focus(),
        );
      } else if (!open && this.layer) {
        this.stack.close(this.layer);
        this.layer = null;
      }
    });
  }

  escape(): void {
    if (this.layer && this.stack.isTop(this.layer) && !this.versions.forced())
      this.versions.snooze();
  }

  trap(event: KeyboardEvent): void {
    trapTab(event, this.panel()?.nativeElement);
  }

  formatDate(value: string): string {
    const [y, m, d] = value.slice(0, 10).split('-').map(Number);
    return y && m && d ? DATE.format(new Date(y, m - 1, d)) : '';
  }
}
