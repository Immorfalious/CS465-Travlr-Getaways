const Trip = require('../models/travlr');
const { validateTrip } = require('../utils/trip-validation');
const tripService = require('../services/trip-service');

// Controllers handle responses; validation and saving happen in their own files.
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();
    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json({ message: 'Could not load trips.' });
  }
};
const tripsFindByCode = async (req, res) => {
  try {
    const trips = await Trip.find({ code: req.params.tripCode }).exec();
    if (!trips.length) return res.status(404).json({ message: 'Trip not found.' });
    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json({ message: 'Could not load the trip.' });
  }
};
const tripsAddTrip = async (req, res) => {
  // Check the form before sending anything to the database.
  const { value, errors } = validateTrip(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ message: 'Check the trip details.', errors });
  }
  try {
    const result = await tripService.addTrip(value);
    return res.status(result.status).json(result.trip || { message: result.message });
  } catch (err) {
    return res.status(500).json({ message: 'Could not save the trip.' });
  }
};
const tripsUpdateTrip = async (req, res) => {
  // Only the fields being edited should make it into the update.
  const { value, errors } = validateTrip(req.body, { partial: true });
  if (Object.keys(errors).length) {
    return res.status(400).json({ message: 'Check the trip details.', errors });
  }
  try {
    const result = await tripService.updateTrip(req.params.tripCode, value);
    return res.status(result.status).json(result.trip || { message: result.message });
  } catch (err) {
    return res.status(500).json({ message: 'Could not update the trip.' });
  }
};
const tripsDeleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({ code: req.params.tripCode }).exec();
    if (!trip) return res.status(404).json({ message: 'Trip not found.' });
    return res.status(200).json({ message: 'Trip deleted.' });
  } catch (err) {
    return res.status(500).json({ message: 'Could not delete the trip.' });
  }
};
module.exports = { tripsList, tripsFindByCode, tripsAddTrip, tripsUpdateTrip, tripsDeleteTrip };
