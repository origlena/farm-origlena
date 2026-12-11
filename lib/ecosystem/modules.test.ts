import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getFeaturedModules,
  getModuleById,
  getModulesByAudience,
  getModulesByLayer,
  ORI_MODULES,
} from './modules';

test('ORI_MODULES contains exact 9 canonical product names', () => {
  const expectedNames = [
    'OriScan',
    'OriSky',
    'OriGrow',
    'OriFlow',
    'OriCare',
    'OriMandi',
    'OriConnect',
    'OriServe',
    'Ori Intelligence',
  ];
  assert.deepEqual(
    ORI_MODULES.map((m) => m.name),
    expectedNames
  );
});

test('layer and audience filtering helpers return consistent subsets', () => {
  assert.equal(getModulesByLayer('all').length, 9);
  assert.equal(getModulesByLayer('interface').length, 2);
  assert.equal(getModulesByLayer('field-sensing').length, 2);
  assert.equal(getModulesByLayer('advisory').length, 4);
  assert.equal(getModulesByLayer('intelligence').length, 1);

  assert.ok(getFeaturedModules().length >= 5);
  assert.ok(getModulesByAudience('farmers').some((m) => m.id === 'oriconnect'));
  assert.ok(getModulesByAudience('mitra').some((m) => m.id === 'oriserve'));
  assert.equal(getModuleById('ori-intelligence')?.name, 'Ori Intelligence');
});
