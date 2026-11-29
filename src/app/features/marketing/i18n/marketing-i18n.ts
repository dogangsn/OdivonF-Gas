import { ResolveFn } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { inject } from '@angular/core';
import type { MarketingCopy } from './copy-tr';

export type { MarketingCopy } from './copy-tr';

/** Languages of the public site. Codes match the app's I18nStore (core/i18n). */
export const MARKETING_LANGS = ['tr', 'en', 'de', 'fr', 'it', 'es', 'nl'] as const;
export type MarketingLang = (typeof MARKETING_LANGS)[number];

export const MARKETING_LANG_NAMES: Record<MarketingLang, string> = {
  tr: 'Türkçe',
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  it: 'Italiano',
  es: 'Español',
  nl: 'Nederlands',
};

export const CONTACT_EMAIL = 'info@odivon.com';

export type MarketingPage = 'home' | 'features' | 'pricing' | 'service' | 'calculator';
export const MARKETING_PAGES: readonly MarketingPage[] = [
  'home',
  'features',
  'pricing',
  'service',
  'calculator',
];

/**
 * Route paths per language, without a leading slash. Turkish keeps the
 * original URLs at the root; the other languages live under /<lang>/ with
 * translated slugs. Changing a slug breaks indexed URLs.
 */
export const MARKETING_SLUGS: Record<MarketingLang, Record<MarketingPage, string>> = {
  tr: {
    home: '',
    features: 'ozellikler',
    pricing: 'fiyatlar',
    service: 'servis-firmalari',
    calculator: 'araclar/co2-esdegeri-hesaplama',
  },
  en: {
    home: 'en',
    features: 'en/features',
    pricing: 'en/pricing',
    service: 'en/service-companies',
    calculator: 'en/tools/co2-equivalent-calculator',
  },
  de: {
    home: 'de',
    features: 'de/funktionen',
    pricing: 'de/preise',
    service: 'de/servicefirmen',
    calculator: 'de/tools/co2-aequivalent-rechner',
  },
  fr: {
    home: 'fr',
    features: 'fr/fonctionnalites',
    pricing: 'fr/tarifs',
    service: 'fr/entreprises-de-maintenance',
    calculator: 'fr/outils/calcul-equivalent-co2',
  },
  it: {
    home: 'it',
    features: 'it/funzionalita',
    pricing: 'it/prezzi',
    service: 'it/aziende-di-assistenza',
    calculator: 'it/strumenti/calcolo-co2-equivalente',
  },
  es: {
    home: 'es',
    features: 'es/funcionalidades',
    pricing: 'es/precios',
    service: 'es/empresas-de-mantenimiento',
    calculator: 'es/herramientas/calculadora-co2-equivalente',
  },
  nl: {
    home: 'nl',
    features: 'nl/functies',
    pricing: 'nl/prijzen',
    service: 'nl/servicebedrijven',
    calculator: 'nl/tools/co2-equivalent-berekenen',
  },
};

/** Absolute site path, e.g. `/de/preise` or `/` for the Turkish home page. */
export function marketingPath(lang: MarketingLang, page: MarketingPage): string {
  return `/${MARKETING_SLUGS[lang][page]}`;
}

/** Every public path, for prerendering and the sitemap. */
export const ALL_MARKETING_PATHS: readonly string[] = MARKETING_LANGS.flatMap((lang) =>
  MARKETING_PAGES.map((page) => MARKETING_SLUGS[lang][page]),
);

const LOADERS: Record<MarketingLang, () => Promise<MarketingCopy>> = {
  tr: () => import('./copy-tr').then((m) => m.TR),
  en: () => import('./copy-en').then((m) => m.EN),
  de: () => import('./copy-de').then((m) => m.DE),
  fr: () => import('./copy-fr').then((m) => m.FR),
  it: () => import('./copy-it').then((m) => m.IT),
  es: () => import('./copy-es').then((m) => m.ES),
  nl: () => import('./copy-nl').then((m) => m.NL),
};

/** Loads one language's copy; each language is its own lazy chunk. */
export function loadMarketingCopy(lang: MarketingLang): Promise<MarketingCopy> {
  return LOADERS[lang]();
}

export const marketingCopyResolver =
  (lang: MarketingLang): ResolveFn<MarketingCopy> =>
  () =>
    loadMarketingCopy(lang);

/** Context for a marketing component: its language, copy and localized links. */
export interface MarketingContext {
  readonly lang: MarketingLang;
  readonly c: MarketingCopy;
  readonly link: (page: MarketingPage) => string;
}

/**
 * Reads the language and copy resolved on the marketing layout route.
 * Works in pages and in components nested inside them.
 */
export function injectMarketing(): MarketingContext {
  let route: ActivatedRoute | null = inject(ActivatedRoute);
  while (route && !route.snapshot.data['copy']) route = route.parent;
  const lang = (route?.snapshot.data['lang'] as MarketingLang | undefined) ?? 'tr';
  const c = route?.snapshot.data['copy'] as MarketingCopy;
  return { lang, c, link: (page) => marketingPath(lang, page) };
}
