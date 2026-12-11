import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_OPERATOR_FARMER_DRAFT,
  validateOperatorFarmerDraft,
} from './operator';
import {
  ASSISTANT_TOPIC_SOURCES,
  classifyAssistantTopic,
} from '../intelligence/assistant';

test('validateOperatorFarmerDraft flags empty required fields', () => {
  const result = validateOperatorFarmerDraft(INITIAL_OPERATOR_FARMER_DRAFT);
  assert.equal(result.isValid, false);
  assert.equal(result.errors.farmerName, 'required');
  assert.equal(result.errors.village, 'required');
  assert.equal(result.errors.phone, 'required');
  assert.equal(result.errors.primaryCrop, 'required');
  assert.equal(result.errors.block, undefined);
});

test('validateOperatorFarmerDraft rejects short names and malformed phone numbers', () => {
  const result = validateOperatorFarmerDraft({
    farmerName: 'A',
    village: 'Harirampur',
    block: 'Harirampur',
    phone: '123',
    preferredLanguage: 'bn',
    primaryCrop: 'Aman Paddy',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.errors.farmerName, 'name_too_short');
  assert.equal(result.errors.phone, 'invalid_phone');
});

test('validateOperatorFarmerDraft accepts valid farmer intake data', () => {
  const result = validateOperatorFarmerDraft({
    farmerName: 'Subrata Mahato',
    village: 'Bairhatta',
    block: 'Harirampur',
    phone: '+91 98300 11223',
    preferredLanguage: 'bn',
    primaryCrop: 'Paddy & Mustard',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('classifyAssistantTopic routes multilingual agricultural topics to appropriate Ori modules', () => {
  assert.equal(classifyAssistantTopic('What soil test do I need for pH and NPK?'), 'soil');
  assert.equal(classifyAssistantTopic('মাটি পরীক্ষার জন্য কী করতে হবে?'), 'soil');
  assert.equal(classifyAssistantTopic('Will rain affect paddy sowing this week?'), 'weather');
  assert.equal(classifyAssistantTopic('When should I irrigate my mustard plot?'), 'irrigation');
  assert.equal(classifyAssistantTopic('Yellow leaf spots appearing on crop'), 'crop-health');
  assert.equal(classifyAssistantTopic('Current mandi price in Dakshin Dinajpur'), 'market');
  assert.equal(classifyAssistantTopic('Planning next Rabi season rotation'), 'crop-plan');

  for (const sources of Object.values(ASSISTANT_TOPIC_SOURCES)) {
    assert.ok(sources.length >= 2, 'Each topic should reference at least 2 Ori module sources');
    for (const modId of sources) {
      assert.ok(modId.startsWith('ori'), `Expected Ori module id, received ${modId}`);
    }
  }
});
