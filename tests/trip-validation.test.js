const test = require('node:test');
const assert = require('node:assert/strict');
const { validateTrip } = require('../app_api/utils/trip-validation');

const trip = {
  code: 'AB12', name: 'Beach Trip', length: '7 days', start: '2026-12-01',
  resort: 'Seaside', perPerson: '$500', image: 'beach.jpg',
  description: 'A week by the water'
};

test('accepts a complete trip and trims the input', () => {
  const { value, errors } = validateTrip({ ...trip, name: '  Beach Trip  ' });
  assert.deepEqual(errors, {});
  assert.equal(value.name, 'Beach Trip');
});
test('rejects required fields that are missing', () => {
  assert.equal(validateTrip({ code: 'AB12' }).errors.name, 'This field is required.');
});
test('rejects an invalid date rather than guessing', () => {
  assert.ok(validateTrip({ ...trip, start: '2026-02-30' }).errors.start);
});
test('rejects unexpected fields on create', () => {
  assert.ok(validateTrip({ ...trip, role: 'admin' }).errors.role);
});
test('allows a partial edit without changing the trip code', () => {
  const { value, errors } = validateTrip({ name: 'Updated Trip' }, { partial: true });
  assert.deepEqual(errors, {});
  assert.deepEqual(value, { name: 'Updated Trip' });
});
test('rejects edits to codes and internal IDs', () => {
  const { errors } = validateTrip({ code: 'NEW', _id: 'fake' }, { partial: true });
  assert.ok(errors.code);
  assert.ok(errors._id);
});
test('rejects blank or empty updates', () => {
  assert.ok(validateTrip({}, { partial: true }).errors.body);
  assert.ok(validateTrip({ name: '  ' }, { partial: true }).errors.name);
});
test('rejects arrays and missing bodies', () => {
  assert.ok(validateTrip([]).errors.body);
  assert.ok(validateTrip(null).errors.body);
});
test('accepts both normal and dollar-sign prices', () => {
  assert.deepEqual(validateTrip({ ...trip, perPerson: '799.00' }).errors, {});
  assert.deepEqual(validateTrip({ ...trip, perPerson: '$799.00' }).errors, {});
});
test('rejects negative or badly formatted prices', () => {
  for (const price of ['abc', '-5', '12.999', '1,000.00', '$', '0x10']) {
    assert.ok(validateTrip({ ...trip, perPerson: price }).errors.perPerson, price);
  }
});
test('checks prices when editing too', () => {
  assert.ok(validateTrip({ perPerson: '-10' }, { partial: true }).errors.perPerson);
  assert.deepEqual(validateTrip({ perPerson: '500.00' }, { partial: true }).errors, {});
});
