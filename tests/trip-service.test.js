const test = require('node:test');
const assert = require('node:assert/strict');
const { createTripService } = require('../app_api/services/trip-service-core');
const details = { code: 'GALR210101', name: 'Gale Reef' };

test('creates a trip when the code is available', async () => {
  const calls = [];
  const Trip = {
    findOne: query => ({ exec: async () => { calls.push(query); return null; } }),
    create: async trip => ({ ...trip, _id: '123' })
  };
  const result = await createTripService(Trip).addTrip(details);
  assert.equal(result.status, 201);
  assert.equal(result.trip.name, 'Gale Reef');
  assert.deepEqual(calls, [{ code: details.code }]);
});
test('does not create a trip with an existing code', async () => {
  let created = false;
  const Trip = {
    findOne: () => ({ exec: async () => ({ code: details.code }) }),
    create: async () => { created = true; }
  };
  const result = await createTripService(Trip).addTrip(details);
  assert.equal(result.status, 409);
  assert.equal(created, false);
});
test('handles duplicate codes found during insertion', async () => {
  const Trip = {
    findOne: () => ({ exec: async () => null }),
    create: async () => { const err = new Error('Duplicate'); err.code = 11000; throw err; }
  };
  assert.equal((await createTripService(Trip).addTrip(details)).status, 409);
});
test('passes database errors back to the controller', async () => {
  const Trip = {
    findOne: () => ({ exec: async () => null }),
    create: async () => { throw new Error('Database unavailable'); }
  };
  await assert.rejects(createTripService(Trip).addTrip(details), /Database unavailable/);
});
test('updates only supplied fields and runs model validation', async () => {
  let received;
  const Trip = {
    findOneAndUpdate: (query, update, options) => {
      received = { query, update, options };
      return { exec: async () => ({ code: details.code, name: 'Updated' }) };
    }
  };
  const result = await createTripService(Trip).updateTrip(details.code, { name: 'Updated' });
  assert.equal(result.status, 200);
  assert.deepEqual(received.query, { code: details.code });
  assert.deepEqual(received.update, { $set: { name: 'Updated' } });
  assert.equal(received.options.runValidators, true);
  assert.equal(received.options.new, true);
});
test('returns not found for a missing trip', async () => {
  const Trip = { findOneAndUpdate: () => ({ exec: async () => null }) };
  assert.equal((await createTripService(Trip).updateTrip('MISSING', { name: 'New' })).status, 404);
});
