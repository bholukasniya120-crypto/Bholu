import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPromptPayload,
  formatResultAsText,
  resolvePageFromLocation,
  validateFeedbackForm,
  validateToolInputs,
} from './aiPrompts';

test('resolvePageFromLocation parses query params and hashes safely', () => {
  assert.equal(resolvePageFromLocation('?page=business-ideas'), 'business-ideas');
  assert.equal(resolvePageFromLocation('', '#business-planner'), 'business-planner');
  assert.equal(resolvePageFromLocation('?page=unknown-route'), 'home');
  assert.equal(resolvePageFromLocation(''), 'home');
});

test('validateToolInputs flags missing required inputs per tool', () => {
  const ideaErrs = validateToolInputs('business-ideas', {
    focusCategory: '',
    skillsOrInterest: 'ab',
  });
  assert.equal(ideaErrs.focusCategory, 'required');
  assert.equal(ideaErrs.skillsOrInterest, 'min3');

  const validIdeaErrs = validateToolInputs('business-ideas', {
    focusCategory: 'Low-Budget',
    skillsOrInterest: 'Handmade candles and packaging',
  });
  assert.deepEqual(validIdeaErrs, {});

  const supportErrs = validateToolInputs('customer-support', {
    scenario: 'Complaint',
    customerMessage: 'hi',
  });
  assert.equal(supportErrs.customerMessage, 'min5');
});

test('validateFeedbackForm validates email and message length', () => {
  const bad = validateFeedbackForm({
    name: 'A',
    email: 'not-an-email',
    topic: '',
    message: 'short',
  });
  assert.equal(bad.name, 'min2');
  assert.equal(bad.email, 'email');
  assert.equal(bad.topic, 'required');
  assert.equal(bad.message, 'min10');

  const good = validateFeedbackForm({
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    topic: 'Feature Feedback',
    message: 'The Hindi toggle works cleanly on my Android device.',
  });
  assert.deepEqual(good, {});
});

test('buildPromptPayload switches language instructions cleanly', () => {
  const hiPayload = buildPromptPayload('product-description', 'hi', {
    productName: 'Herbal Hair Oil',
    keyFeatures: 'Cold-pressed coconut and amla blend, 200ml glass bottle',
  });
  assert.match(hiPayload.systemInstruction, /Hindi \(Devanagari script\)/);
  assert.match(hiPayload.userPrompt, /Herbal Hair Oil/);

  const enPayload = buildPromptPayload('business-planner', 'en', {
    businessConcept: 'Campus tiffin delivery',
    targetMarket: 'Hostel students',
  });
  assert.match(enPayload.systemInstruction, /practical English/);
  assert.match(enPayload.userPrompt, /Campus tiffin delivery/);
});

test('formatResultAsText formats structured AI output for export', () => {
  const txt = formatResultAsText({
    title: 'Starter Plan',
    summary: 'Lean launch outline.',
    sections: [{ heading: 'Budget', items: ['Domain: ₹0', 'Packaging: ₹1,500'] }],
    nextSteps: ['Talk to 5 local customers'],
  });
  assert.match(txt, /Starter Plan/);
  assert.match(txt, /- Domain: ₹0/);
  assert.match(txt, /\* Talk to 5 local customers/);
});
