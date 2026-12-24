const test = require('node:test');
const assert = require('node:assert/strict');
const { validateComplaint, validateStatus, CATEGORIES, STATUSES } = require('../src/validation');

const validRequest = {
  studentName: 'Amina Raza', studentEmail: 'amina@cuisahiwal.edu.pk', category: 'Academic guidance',
  location: '', priority: 'Normal', title: 'Question about course support',
  description: 'I would like to know which campus office can advise me about course support.', consent: true
};

test('accepts a complete non-facilities request and trims submitted text', () => {
  const result = validateComplaint({ ...validRequest, title: ` ${validRequest.title} ` });
  assert.equal(result.valid, true);
  assert.equal(result.values.title, validRequest.title);
});

test('preserves the original facilities categories for existing workflow data', () => {
  for (const category of ['Classroom', 'Laboratory', 'Furniture', 'Electricity', 'Internet']) assert.ok(CATEGORIES.includes(category));
});

test('rejects invalid email, unknown area, short description, and missing consent', () => {
  const result = validateComplaint({ ...validRequest, studentEmail: 'not-an-email', category: 'Cafeteria', description: 'Broken', consent: false });
  assert.equal(result.valid, false);
  assert.ok(result.errors.studentEmail);
  assert.ok(result.errors.category);
  assert.ok(result.errors.description);
  assert.ok(result.errors.consent);
});

test('accepts only the supported case workflow statuses', () => {
  for (const status of STATUSES) assert.equal(validateStatus(status), true);
  assert.equal(validateStatus('In progress'), false);
  assert.equal(validateStatus('Injected SQL'), false);
});

test('allows optional campus location but rejects oversized locations', () => {
  assert.equal(validateComplaint(validRequest).valid, true);
  const result = validateComplaint({ ...validRequest, location: 'X'.repeat(121) });
  assert.ok(result.errors.location);
});
