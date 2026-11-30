/**
 * What each F-Gas plan includes. Prices and plan names come from MainAPI
 * (`payments/saas-plans/catalog`); these limits mirror MainAPI
 * `shared/product-platform/fgas-entitlements.ts`, which enforces them.
 */
export interface PlanContent {
  readonly tagline: string;
  readonly icon: string;
  readonly features: readonly string[];
}

const PLAN_CONTENT: Record<string, PlanContent> = {
  starter: {
    tagline: 'Tek tesis ve küçük ekipler için yasal kontrol takibi.',
    icon: 'rocket_launch',
    features: ['100 ekipmana kadar', '2.500 operasyon kaydı', '3 kullanıcı'],
  },
  pro: {
    tagline: 'Çok tesisli işletmeler ve servis firmaları için.',
    icon: 'workspace_premium',
    features: [
      '1.000 ekipmana kadar',
      '25.000 operasyon kaydı',
      '15 kullanıcı',
      'Gelişmiş rapor ve dışa aktarım',
    ],
  },
  enterprise: {
    tagline: 'Kurumsal yönetişim, sınırsız ölçek ve öncelikli destek.',
    icon: 'domain',
    features: [
      'Sınırsız ekipman ve operasyon',
      'Sınırsız kullanıcı',
      'Gelişmiş rapor ve dışa aktarım',
      'Öncelikli destek',
    ],
  },
};

/** Included in every plan (same app for all; only limits differ). */
export const INCLUDED_IN_ALL: readonly { icon: string; text: string }[] = [
  { icon: 'event_upcoming', text: 'Kontrol takvimi ve geciken kontrol uyarıları' },
  { icon: 'calculate', text: 'kg × GWP ile otomatik CO₂e ve kontrol periyodu' },
  { icon: 'fact_check', text: 'Sızıntı kontrolü, gaz hareketi ve teknisyen kayıtları' },
  { icon: 'history', text: 'Değişmez denetim izi ve sürüm geçmişi' },
];

const FALLBACK: PlanContent = {
  tagline: 'Odivon F-Gas aboneliği.',
  icon: 'verified',
  features: ['F-Gas uyum modülleri', 'Değişmez denetim izi'],
};

export function planContent(id: string): PlanContent {
  return PLAN_CONTENT[id] ?? FALLBACK;
}

/** The plan shown as recommended: `pro` when sold, else the middle one. */
export function recommendedPlanId(ids: readonly string[]): string | null {
  if (ids.includes('pro')) return 'pro';
  return ids[Math.floor(ids.length / 2)] ?? null;
}

/** Yearly saving against twelve monthly payments, in TL and percent; null when not cheaper. */
export function yearlySaving(
  monthly: number | null,
  yearly: number | null,
): { amount: number; percent: number } | null {
  if (!monthly || !yearly) return null;
  const amount = monthly * 12 - yearly;
  if (amount <= 0) return null;
  return { amount, percent: Math.round((amount / (monthly * 12)) * 100) };
}

/** Turkish T.C. kimlik no checksum (11 digits, first not 0). */
export function validIdentityNumber(value: string): boolean {
  if (!/^[1-9]\d{10}$/.test(value)) return false;
  const d = value.split('').map(Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8];
  const even = d[1] + d[3] + d[5] + d[7];
  const tenth = (((odd * 7 - even) % 10) + 10) % 10;
  const eleventh = d.slice(0, 10).reduce((sum, n) => sum + n, 0) % 10;
  return d[9] === tenth && d[10] === eleventh;
}

/** Mobile number as PayTR expects it: digits only, Turkish numbers as 05XXXXXXXXX. */
export function normalizePhone(value: string): string {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('90') && digits.length === 12) digits = '0' + digits.slice(2);
  if (digits.length === 10 && digits.startsWith('5')) digits = '0' + digits;
  return digits;
}
