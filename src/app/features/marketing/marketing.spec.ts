import { registerLocaleData } from '@angular/common';
import localeTr from '@angular/common/locales/tr';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import axe from 'axe-core';
import { Co2CalculatorPage, refrigerantLabel } from './co2-calculator-page';
import { HomePage } from './home-page';
import { PricingPage } from './pricing-page';
import { FeaturesPage } from './features-page';
import { ServiceCompaniesPage } from './service-companies-page';
import {
  ALL_MARKETING_PATHS,
  MARKETING_LANGS,
  MarketingCopy,
  MarketingLang,
  loadMarketingCopy,
} from './i18n/marketing-i18n';
import { co2EquivalentTonnes, leakCheckIntervalMonths, refrigerantGwp } from './refrigerants';

registerLocaleData(localeTr, 'tr-TR');

async function render(component: unknown, lang: MarketingLang = 'tr') {
  const copy = await loadMarketingCopy(lang);
  await TestBed.configureTestingModule({
    imports: [component as never],
    providers: [
      provideRouter([]),
      { provide: ActivatedRoute, useValue: { snapshot: { data: { lang, copy } }, parent: null } },
    ],
  }).compileComponents();
  const fixture = TestBed.createComponent(component as never);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

async function blockingViolations(component: unknown) {
  const element = await render(component);
  const result = await axe.run(element, {
    resultTypes: ['violations'],
  });
  return result.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
}

describe('marketing refrigerant rules', () => {
  it('matches the MainAPI GWP values and thresholds', () => {
    expect(refrigerantGwp('R410A')).toBe(2256);
    expect(refrigerantGwp('R404A')).toBe(4728);
    expect(co2EquivalentTonnes(25, 2256)).toBe(56.4);
    expect(
      leakCheckIntervalMonths({
        co2EquivalentTonnes: 56.4,
        hermeticallySealed: false,
        leakDetectionSystem: false,
        equipmentType: 'air-conditioning',
      }),
    ).toBe(6);
  });

  it('formats refrigerant names the industry way', () => {
    expect(refrigerantLabel('R410A')).toBe('R-410A');
    expect(refrigerantLabel('R134A')).toBe('R-134a');
    expect(refrigerantLabel('R1234ZE')).toBe('R-1234ze(E)');
    expect(refrigerantLabel('R32')).toBe('R-32');
  });
});

describe('marketing pages accessibility', () => {
  it('home page has no critical or serious AXE violations', async () => {
    expect(await blockingViolations(HomePage)).toEqual([]);
  });
  it('pricing page has no critical or serious AXE violations', async () => {
    expect(await blockingViolations(PricingPage)).toEqual([]);
  });
  it('calculator page has no critical or serious AXE violations', async () => {
    expect(await blockingViolations(Co2CalculatorPage)).toEqual([]);
  });
});

/** Same keys and the same list lengths as the Turkish copy, recursively. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
  return typeof value;
}

describe('marketing languages', () => {
  it('every language has the full Turkish structure', async () => {
    const tr = shape(await loadMarketingCopy('tr'));
    for (const lang of MARKETING_LANGS) {
      expect(shape(await loadMarketingCopy(lang)), lang).toEqual(tr);
    }
  });

  it('uses a unique path for every page and language', () => {
    expect(ALL_MARKETING_PATHS.length).toBe(35);
    expect(new Set(ALL_MARKETING_PATHS).size).toBe(ALL_MARKETING_PATHS.length);
  });

  it('renders pages in German without Turkish copy', async () => {
    const de: MarketingCopy = await loadMarketingCopy('de');
    const html = (await render(HomePage, 'de')).textContent ?? '';
    expect(html).toContain(de.home.h1Accent);
    expect(html).toContain(de.faq.home[0].q);
    expect(html).not.toContain('Sık sorulan sorular');
  });

  it('features and service pages render in every language', async () => {
    for (const lang of MARKETING_LANGS) {
      TestBed.resetTestingModule();
      const copy = await loadMarketingCopy(lang);
      expect((await render(FeaturesPage, lang)).textContent).toContain(copy.features.title);
      TestBed.resetTestingModule();
      expect((await render(ServiceCompaniesPage, lang)).textContent).toContain(copy.service.title);
    }
  });

  it('uses the info@ contact address', async () => {
    const html = (await render(HomePage)).innerHTML;
    expect(html).toContain('mailto:info@odivon.com');
    expect(html).not.toContain('destek@');
  });
});
