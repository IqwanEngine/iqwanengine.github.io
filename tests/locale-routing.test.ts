import { describe, expect, it } from 'vitest';
import { getMessages } from '@/data/messages';
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  buildLocalePath,
  extractLocaleFromPathname,
  isSupportedLocale,
  resolveLocaleSwitchPath,
} from '@/lib/i18n';
import { createLocalizedMetadata } from '@/lib/metadata';

describe('locale routing', () => {
  it('sets English as the default locale and supports en and ms', () => {
    expect(DEFAULT_LOCALE).toBe('en');
    expect(SUPPORTED_LOCALES).toEqual(['en', 'ms']);
    expect(isSupportedLocale('en')).toBe(true);
    expect(isSupportedLocale('ms')).toBe(true);
    expect(isSupportedLocale('fr')).toBe(false);
  });

  it('extracts locale and rest path cleanly', () => {
    expect(extractLocaleFromPathname('/en')).toEqual({
      locale: 'en',
      restPath: '',
    });
    expect(extractLocaleFromPathname('/ms/projects/')).toEqual({
      locale: 'ms',
      restPath: '/projects',
    });
    expect(extractLocaleFromPathname('/')).toEqual({
      locale: null,
      restPath: '',
    });
  });

  it('switches to the equivalent translated page when available', () => {
    expect(resolveLocaleSwitchPath('/en', 'ms')).toBe('/ms');
    expect(resolveLocaleSwitchPath('/ms', 'en')).toBe('/en');
    expect(resolveLocaleSwitchPath('/en/projects', 'ms')).toBe('/ms/projects');
    expect(resolveLocaleSwitchPath('/ms/security', 'en')).toBe('/en/security');
    expect(resolveLocaleSwitchPath('/en/contact', 'ms')).toBe('/ms/contact');
  });

  it('falls back to the matching locale home page when a route has no translation', () => {
    expect(resolveLocaleSwitchPath('/en/untranslated-page', 'ms')).toBe('/ms');
    expect(resolveLocaleSwitchPath('/ms/some-custom-slug', 'en')).toBe('/en');
    expect(resolveLocaleSwitchPath('/unknown', 'ms')).toBe('/ms');
  });

  it('builds locale paths without duplicate slashes', () => {
    expect(buildLocalePath('en')).toBe('/en');
    expect(buildLocalePath('ms', '/projects')).toBe('/ms/projects');
    expect(buildLocalePath('en', 'security')).toBe('/en/security');
  });
});

describe('localization dictionaries and metadata', () => {
  it('provides non-empty translated copy for both en and ms without missing keys', () => {
    const en = getMessages('en');
    const ms = getMessages('ms');

    expect(en.nav.projects).toBe('Projects');
    expect(ms.nav.projects).toBe('Projek');
    expect(en.executiveBriefModal.submitButton).toBe('CONTINUE');
    expect(ms.executiveBriefModal.submitButton).toBe('TERUSKAN');
    expect(en.shellPages.home.activeLocaleValue).toBe('en');
    expect(ms.shellPages.home.activeLocaleValue).toBe('ms');
  });

  it('generates localized titles, descriptions and hreflang alternates', () => {
    const enMeta = createLocalizedMetadata('en', 'home');
    const msMeta = createLocalizedMetadata('ms', 'home');

    expect(enMeta.title).toContain('Systems Architecture');
    expect(msMeta.title).toContain('Seni Bina Sistem');
    expect(enMeta.alternates?.canonical).toBe('/en');
    expect(msMeta.alternates?.canonical).toBe('/ms');
    expect(enMeta.alternates?.languages).toEqual({
      en: '/en',
      ms: '/ms',
      'x-default': '/en',
    });
  });
});
