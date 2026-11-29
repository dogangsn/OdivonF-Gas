import { ResolveFn, Route, Routes } from '@angular/router';
import { SOFTWARE_LD, SeoPage, breadcrumbLd, faqLd } from '../../core/seo/seo';
import {
  ALL_MARKETING_PATHS,
  MARKETING_LANGS,
  MARKETING_PAGES,
  MARKETING_SLUGS,
  MarketingLang,
  MarketingPage,
  loadMarketingCopy,
  marketingCopyResolver,
  marketingPath,
} from './i18n/marketing-i18n';

/** Public, indexable pages. Each is prerendered to static HTML (see app.routes.server.ts). */
export const MARKETING_PATHS = ALL_MARKETING_PATHS;

const COMPONENTS: Record<MarketingPage, Route['loadComponent']> = {
  home: () => import('./home-page').then((m) => m.HomePage),
  features: () => import('./features-page').then((m) => m.FeaturesPage),
  pricing: () => import('./pricing-page').then((m) => m.PricingPage),
  service: () => import('./service-companies-page').then((m) => m.ServiceCompaniesPage),
  calculator: () => import('./co2-calculator-page').then((m) => m.Co2CalculatorPage),
};

/** Builds the page's SEO data (title, hreflang alternates, JSON-LD) in its language. */
function seoResolver(lang: MarketingLang, page: MarketingPage): ResolveFn<SeoPage> {
  return async () => {
    const c = await loadMarketingCopy(lang);
    const path = marketingPath(lang, page);
    const crumb = (name: string) =>
      breadcrumbLd([
        { name: c.seo.breadcrumbHome, path: marketingPath(lang, 'home') },
        { name, path },
      ]);
    const jsonLd: Record<MarketingPage, readonly Record<string, unknown>[]> = {
      home: [
        { ...SOFTWARE_LD, description: c.seo.software, url: `${SOFTWARE_LD.url}${path}` },
        faqLd(c.faq.home),
      ],
      features: [crumb(c.layout.nav.features)],
      pricing: [crumb(c.layout.nav.pricing), faqLd(c.faq.pricing)],
      service: [crumb(c.layout.nav.service), faqLd(c.faq.service)],
      calculator: [crumb(c.layout.nav.calculator), faqLd(c.faq.calculator)],
    };
    return {
      ...c.seo[page],
      path,
      lang,
      locale: c.ogLocale,
      alternates: MARKETING_LANGS.map((alt) => ({ lang: alt, path: marketingPath(alt, page) })),
      jsonLd: jsonLd[page],
    };
  };
}

function languageRoutes(lang: MarketingLang): Route {
  const base = lang === 'tr' ? '' : lang;
  const slug = (page: MarketingPage) =>
    MARKETING_SLUGS[lang][page].slice(base.length).replace(/^\//, '');
  return {
    path: base,
    loadComponent: () => import('./marketing-layout').then((m) => m.MarketingLayout),
    data: { lang },
    resolve: { copy: marketingCopyResolver(lang) },
    children: MARKETING_PAGES.map((page) => ({
      path: slug(page),
      pathMatch: 'full' as const,
      loadComponent: COMPONENTS[page],
      data: { page },
      resolve: { seo: seoResolver(lang, page) },
    })),
  };
}

/** Turkish at the root (original URLs), every other language under /<lang>/. */
export const MARKETING_ROUTES: Routes = MARKETING_LANGS.map(languageRoutes);
