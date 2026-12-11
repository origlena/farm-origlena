import test from 'node:test';
import assert from 'node:assert/strict';
import { getDictionary, isSupportedLocale, normalizeLocale, TRANSLATIONS } from './index';
import { getV2Dictionary, V2_TRANSLATIONS } from './v2';
import { ORI_MODULES } from '../ecosystem/modules';

function collectNonEmptyLeafChecks(
  obj: unknown,
  path: string,
  failures: string[]
): void {
  if (typeof obj === 'string') {
    if (obj.trim().length === 0) {
      failures.push(`Empty string at ${path}`);
    }
    return;
  }
  if (Array.isArray(obj)) {
    if (obj.length === 0) {
      failures.push(`Empty array at ${path}`);
    }
    obj.forEach((item, idx) => collectNonEmptyLeafChecks(item, `${path}[${idx}]`, failures));
    return;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      collectNonEmptyLeafChecks(value, path ? `${path}.${key}` : key, failures);
    }
  }
}

test('normalizeLocale resolves supported and regional BCP-47 locales safely', () => {
  assert.equal(isSupportedLocale('en'), true);
  assert.equal(isSupportedLocale('bn'), true);
  assert.equal(isSupportedLocale('hi'), true);
  assert.equal(isSupportedLocale('fr'), false);

  assert.equal(normalizeLocale('bn-IN'), 'bn');
  assert.equal(normalizeLocale('hi-IN'), 'hi');
  assert.equal(normalizeLocale('en-US'), 'en');
  assert.equal(normalizeLocale('unknown'), 'en');
  assert.equal(normalizeLocale(null), 'en');
});

test('all three languages provide complete non-empty content and cover all 9 Ori modules', () => {
  for (const locale of ['en', 'bn', 'hi'] as const) {
    const dict = getDictionary(locale);
    const failures: string[] = [];
    collectNonEmptyLeafChecks(dict, locale, failures);
    assert.deepEqual(failures, [], `Missing translations in ${locale}: ${failures.join(', ')}`);

    for (const mod of ORI_MODULES) {
      assert.ok(dict.modules[mod.id], `Missing module ${mod.id} in ${locale}`);
      assert.ok(dict.modules[mod.id].shortRole.length > 0);
      assert.ok(dict.modules[mod.id].summary.length > 0);
    }
  }
});

test('all three languages provide complete non-empty V2.0 redesign dictionaries', () => {
  for (const locale of ['en', 'bn', 'hi'] as const) {
    const dict = getV2Dictionary(locale);
    const failures: string[] = [];
    collectNonEmptyLeafChecks(dict, `v2.${locale}`, failures);
    assert.deepEqual(failures, [], `Missing V2 translations in ${locale}: ${failures.join(', ')}`);
  }

  assert.notEqual(V2_TRANSLATIONS.en.home.approachPhilosophy, V2_TRANSLATIONS.bn.home.approachPhilosophy);
  assert.notEqual(V2_TRANSLATIONS.en.home.approachPhilosophy, V2_TRANSLATIONS.hi.home.approachPhilosophy);
  assert.notEqual(V2_TRANSLATIONS.en.oriserve.overviewTitle, V2_TRANSLATIONS.bn.oriserve.overviewTitle);
  assert.notEqual(V2_TRANSLATIONS.en.oriserve.overviewTitle, V2_TRANSLATIONS.hi.oriserve.overviewTitle);
});

test('Bengali and Hindi hero headlines are genuinely localized rather than copied English', () => {
  assert.notEqual(TRANSLATIONS.en.home.heroHeadline, TRANSLATIONS.bn.home.heroHeadline);
  assert.notEqual(TRANSLATIONS.en.home.heroHeadline, TRANSLATIONS.hi.home.heroHeadline);
  assert.notEqual(TRANSLATIONS.bn.home.heroHeadline, TRANSLATIONS.hi.home.heroHeadline);
  assert.equal(TRANSLATIONS.en.home.heroHeadline, 'Intelligence for Every Field. Confidence for Every Harvest.');
});
