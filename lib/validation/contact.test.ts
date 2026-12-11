import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_CONTACT_VALUES, validateContactForm } from './contact';

test('rejects empty contact form with required field errors', () => {
  const result = validateContactForm(INITIAL_CONTACT_VALUES);
  assert.equal(result.isValid, false);
  assert.equal(result.errors.fullName, 'required');
  assert.equal(result.errors.email, 'required');
  assert.equal(result.errors.location, 'required');
  assert.equal(result.errors.message, 'required');
  assert.equal(result.errors.phone, undefined);
});

test('validates email format, optional phone format, and message length boundaries', () => {
  const result = validateContactForm({
    fullName: 'A',
    email: 'invalid-email',
    phone: '123',
    organization: 'Dakshin Dinajpur FPO',
    location: 'Harirampur',
    category: 'farmer-pilot',
    message: 'Too short',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.errors.fullName, 'name_too_short');
  assert.equal(result.errors.email, 'invalid_email');
  assert.equal(result.errors.phone, 'invalid_phone');
  assert.equal(result.errors.message, 'message_too_short');
});

test('accepts a valid inquiry payload with or without optional phone', () => {
  const result = validateContactForm({
    fullName: 'Anirban Roy',
    email: 'anirban.roy@example.org',
    phone: '+91 98300 11223',
    organization: 'Harirampur Farmers Collective',
    location: 'Harirampur, Dakshin Dinajpur',
    category: 'institution',
    message: 'We would like to learn more about onboarding farmers for the Harirampur pilot.',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});
