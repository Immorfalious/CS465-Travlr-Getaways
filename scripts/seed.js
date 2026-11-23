const mongoose = require('mongoose');
const { connect } = require('../app_api/models/db');
const Trip = require('../app_api/models/travlr');
const trips = require('../trips.json');

async function seed() {
  for (const trip of trips) await new Trip(trip).validate();
  await connect();
  await Trip.init();
  for (const trip of trips) {
    await Trip.findOneAndUpdate({ code: trip.code }, trip, {
      upsert: true, runValidators: true, setDefaultsOnInsert: true
    });
  }
  console.log(`Seeded ${trips.length} sample trips into travlr.trips.`);
}

seed().catch(err => { console.error(err.message); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
