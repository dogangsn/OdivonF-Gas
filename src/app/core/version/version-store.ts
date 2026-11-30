import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { BUILD_INFO } from './build-info';

export interface ReleaseEntry {
  readonly version: string;
  readonly date?: string;
  readonly notes?: Partial<Record<string, readonly string[]>>;
}
export interface RemoteVersion {
  version: string;
  buildId?: string;
  commit?: string;
  releasedAt?: string;
  releaseNotes?: string[];
  releaseNotesByLang?: Partial<Record<string, readonly string[]>>;
  releases?: ReleaseEntry[];
}

/** Compares `x.y.z` versions; anything after `-` or `+` is ignored. */
export function compareVersions(a: string, b: string): number {
  const parse = (v: string) =>
    v
      .split(/[+-]/)[0]
      .split('.')
      .map((n) => Number.parseInt(n, 10) || 0);
  const [left, right] = [parse(a), parse(b)];
  for (let i = 0; i < 3; i++) {
    const diff = (left[i] ?? 0) - (right[i] ?? 0);
    if (diff !== 0) return Math.sign(diff);
  }
  return 0;
}

/** Releases newer than `current` up to `latest`, newest first. */
export function releasesBetween(remote: RemoteVersion, current: string): readonly ReleaseEntry[] {
  const list = remote.releases?.length
    ? remote.releases
    : [
        {
          version: remote.version,
          date: remote.releasedAt,
          notes: remote.releaseNotesByLang ?? { tr: remote.releaseNotes ?? [] },
        },
      ];
  return list
    .filter(
      (entry) =>
        compareVersions(entry.version, current) > 0 &&
        compareVersions(entry.version, remote.version) <= 0,
    )
    .sort((a, b) => compareVersions(b.version, a.version));
}

@Injectable({ providedIn: 'root' })
export class VersionStore {
  private readonly document = inject(DOCUMENT);
  private timer: number | undefined;
  readonly current = BUILD_INFO;
  readonly remote = signal<RemoteVersion | null>(null);
  readonly updateRequired = signal(false);
  /** MainAPI answered 426: this client is below the minimum, so it cannot be postponed. */
  readonly forced = signal(false);
  /** The user chose "Sonra"; the dialog comes back after the snooze. */
  private readonly snoozed = signal(false);
  private snoozeTimer: number | undefined;
  readonly updating = signal(false);
  readonly showDialog = computed(() => this.updateRequired() && (this.forced() || !this.snoozed()));
  /** Release entries the user gets by updating (several when more than one release was missed). */
  readonly pending = computed(() => {
    const remote = this.remote();
    return remote ? releasesBetween(remote, this.current.version) : [];
  });

  start(): void {
    if (this.timer || typeof window === 'undefined') return;
    void this.check();
    this.timer = window.setInterval(() => void this.check(), 300_000);
    this.document.addEventListener('visibilitychange', () => {
      if (this.document.visibilityState === 'visible') void this.check();
    });
  }
  async check(): Promise<void> {
    try {
      const response = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!response.ok) return;
      const value = (await response.json()) as RemoteVersion;
      this.remote.set(value);
      if (value.buildId && value.buildId !== BUILD_INFO.buildId) this.updateRequired.set(true);
    } catch {}
  }
  requireUpdate(): void {
    this.forced.set(true);
    this.updateRequired.set(true);
    void this.check();
  }
  snooze(minutes = 30): void {
    if (this.forced()) return;
    this.snoozed.set(true);
    clearTimeout(this.snoozeTimer);
    this.snoozeTimer = window.setTimeout(() => this.snoozed.set(false), minutes * 60_000);
  }
  async applyUpdate(): Promise<void> {
    if (this.updating()) return;
    this.updating.set(true);
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((x) => x.unregister()));
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(
          keys
            .filter((x) => x.startsWith('ngsw:') || x.startsWith('odivon:'))
            .map((x) => caches.delete(x)),
        );
      }
    } finally {
      window.location.reload();
    }
  }
}
