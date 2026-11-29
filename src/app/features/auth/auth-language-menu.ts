import { Component, ElementRef, inject, signal } from '@angular/core';
import { I18nStore, LANGUAGES, SupportedLang, TranslatePipe } from '../../core/i18n/i18n';

/** Compact language picker for the sign-in, sign-up and recovery screens. */
@Component({
  selector: 'app-auth-language-menu',
  imports: [TranslatePipe],
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'open.set(false)',
  },
  template: `
    <div class="relative">
      <button
        type="button"
        class="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3 text-xs font-bold text-slate-700 shadow-xs backdrop-blur transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-indigo-500/60"
        [attr.aria-expanded]="open()"
        aria-haspopup="listbox"
        [attr.aria-label]="'auth.language' | t"
        (click)="open.update((v) => !v)"
      >
        <span class="material-symbols-rounded !text-[18px] text-slate-400" aria-hidden="true"
          >language</span
        >
        <span>{{ i18n.active().nativeName }}</span>
        <span
          class="material-symbols-rounded !text-[18px] text-slate-400 transition-transform"
          [class.rotate-180]="open()"
          aria-hidden="true"
          >expand_more</span
        >
      </button>
      @if (open()) {
        <ul
          role="listbox"
          [attr.aria-label]="'auth.language' | t"
          class="absolute end-0 z-30 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900"
        >
          @for (language of options; track language.code) {
            <li>
              <button
                type="button"
                role="option"
                [attr.aria-selected]="language.code === i18n.currentLang()"
                class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-start text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                [class.!bg-indigo-50]="language.code === i18n.currentLang()"
                [class.!text-indigo-700]="language.code === i18n.currentLang()"
                (click)="choose(language.code)"
              >
                <span class="text-base leading-none" aria-hidden="true">{{ language.flag }}</span>
                <span class="flex-1">{{ language.nativeName }}</span>
                @if (language.code === i18n.currentLang()) {
                  <span class="material-symbols-rounded !text-[18px]" aria-hidden="true"
                    >check</span
                  >
                }
              </button>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class AuthLanguageMenu {
  readonly i18n = inject(I18nStore);
  readonly open = signal(false);
  /** Same seven languages as the public site. */
  readonly options = LANGUAGES.filter((l) => l.code !== 'ar');
  private readonly host = inject(ElementRef<HTMLElement>);

  choose(code: SupportedLang): void {
    this.i18n.setLanguage(code);
    this.open.set(false);
  }

  onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node))
      this.open.set(false);
  }
}
