const Trip = require('../models/travlr');

const tripsList = async (req, res) => {
  try {
    return res.status(200).json(await Trip.find({}).exec());
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const tripsFindByCode = async (req, res) => {
  try {
    const trips = await Trip.find({ code: req.params.tripCode }).exec();
    if (trips.length === 0) return res.status(404).json({ message: 'Trip not found' });
    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const tripsAddTrip = async (req, res) => {
  try {
    const existing = await Trip.findOne({ code: req.body.code }).exec();
    if (existing) return res.status(409).json({ message: 'Trip code already exists' });
    const trip = await Trip.create(req.body);
    return res.status(201).json(trip);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const tripsUpdateTrip = async (req, res) => {
  try {
    // The trip code is used to find the trip, so keep it the same when editing.
    const updates = { ...req.body };
    delete updates._id;
    delete updates.code;
    const trip = await Trip.findOneAndUpdate(
      { code: req.params.tripCode }, updates, { new: true, runValidators: true }
    ).exec();
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    return res.status(200).json(trip);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const tripsDeleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({ code: req.params.tripCode }).exec();
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    return res.status(200).json({ message: 'Trip deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = { tripsList, tripsFindByCode, tripsAddTrip, tripsUpdateTrip, tripsDeleteTrip };
