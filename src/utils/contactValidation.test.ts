import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm } from './contactValidation';

test('rejects empty required fields with specific errors', () => {
  const result = validateContactForm(
    {
      fullName: '',
      email: '',
      subject: '',
      message: '',
      honeypot: '',
    },
    1000,
    5000
  );

  assert.equal(result.valid, false);
  assert.equal(result.isSpam, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('rejects invalid email addresses', () => {
  const result = validateContactForm(
    {
      fullName: 'Dr. Kavita Rao',
      email: 'not-an-email',
      subject: 'Research Collaboration',
      message: 'We would like to discuss polymer characterization.',
      honeypot: '',
    },
    1000,
    5000
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.email);
  assert.equal(result.errors.fullName, undefined);
});

test('blocks submissions triggering honeypot spam trap', () => {
  const result = validateContactForm(
    {
      fullName: 'Spam Bot',
      email: 'bot@example.com',
      subject: 'Offer',
      message: 'Automated promotional message text here.',
      honeypot: 'http://spam.example',
    },
    1000,
    5000
  );

  assert.equal(result.valid, false);
  assert.equal(result.isSpam, true);
  assert.ok(result.errors.form);
});

test('accepts valid academic inquiry after normal dwell time', () => {
  const result = validateContactForm(
    {
      fullName: 'Dr. Kavita Rao',
      email: 'k.rao@university.example',
      subject: 'Symposium Keynote Invitation',
      message: 'We invite your participation in our materials science colloquium.',
      honeypot: '',
    },
    1000,
    5000
  );

  assert.equal(result.valid, true);
  assert.equal(result.isSpam, false);
  assert.deepEqual(result.errors, {});
});
