// Keep database updates out of the route handlers.
function createTripService(Trip) {
  async function addTrip(details) {
    // Check the code before saving so duplicate trips get a clear message.
    const exists = await Trip.findOne({ code: details.code }).exec();
    if (exists) return { status: 409, message: 'Trip code already exists.' };
    try {
      const trip = await Trip.create(details);
      return { status: 201, trip };
    } catch (err) {
      // MongoDB also checks duplicates when two saves happen together.
      if (err.code === 11000) return { status: 409, message: 'Trip code already exists.' };
      throw err;
    }
  }
  async function updateTrip(code, changes) {
    const trip = await Trip.findOneAndUpdate(
      { code }, { $set: changes },
      { new: true, runValidators: true, context: 'query' }
    ).exec();
    if (!trip) return { status: 404, message: 'Trip not found.' };
    return { status: 200, trip };
  }
  return { addTrip, updateTrip };
}
module.exports = { createTripService };
