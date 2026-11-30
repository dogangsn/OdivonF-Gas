import { compareVersions, releasesBetween } from './version-store';

describe('version transition', () => {
  it('orders versions numerically', () => {
    expect(compareVersions('1.10.0', '1.9.3')).toBe(1);
    expect(compareVersions('1.4.0', '1.4.0')).toBe(0);
    expect(compareVersions('0.0.0', '1.0.0')).toBe(-1);
  });
  it('lists every release the user skipped, newest first', () => {
    const remote = {
      version: '1.4.0',
      releases: [
        { version: '1.4.0', notes: { tr: ['d'] } },
        { version: '1.3.0', notes: { tr: ['c'] } },
        { version: '1.2.0', notes: { tr: ['b'] } },
      ],
    };
    expect(releasesBetween(remote, '1.2.0').map((r) => r.version)).toEqual(['1.4.0', '1.3.0']);
    expect(releasesBetween(remote, '1.4.0')).toEqual([]);
  });
});
