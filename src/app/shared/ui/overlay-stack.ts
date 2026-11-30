import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

/**
 * Open drawers and dialogs, top-most last. Escape closes only the top one, the page behind does
 * not scroll while any is open, and focus returns to whatever opened each layer.
 */
@Injectable({ providedIn: 'root' })
export class OverlayStack {
  private readonly document = inject(DOCUMENT);
  private readonly layers: symbol[] = [];
  private overflow = '';

  open(): symbol {
    const id = Symbol('overlay');
    if (!this.layers.length) {
      const body = this.document.body;
      this.overflow = body.style.overflow;
      body.style.overflow = 'hidden';
    }
    this.layers.push(id);
    return id;
  }

  close(id: symbol | null): void {
    if (!id) return;
    const index = this.layers.indexOf(id);
    if (index < 0) return;
    this.layers.splice(index, 1);
    if (!this.layers.length) this.document.body.style.overflow = this.overflow;
  }

  isTop(id: symbol | null): boolean {
    return id !== null && this.layers[this.layers.length - 1] === id;
  }
}

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])';

export function focusableIn(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (node) => !node.closest('[inert]') && node.getClientRects().length > 0,
  );
}

/** Keeps Tab / Shift+Tab inside `root`. */
export function trapTab(event: KeyboardEvent, root: HTMLElement | undefined): void {
  if (!root || event.key !== 'Tab') return;
  const nodes = focusableIn(root);
  if (!nodes.length) {
    event.preventDefault();
    root.focus();
    return;
  }
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  const active = root.ownerDocument.activeElement;
  if (event.shiftKey && (active === first || active === root)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}
