const Trip = require('../models/travlr');
const { createTripService } = require('./trip-service-core');
// Use the same service logic with the real Mongoose model.
module.exports = createTripService(Trip);
