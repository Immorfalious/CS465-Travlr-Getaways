const router = require('express').Router();
const trips = require('../controllers/trips');
const auth = require('../controllers/auth');
const { requireAdmin } = require('../middleware/auth');
router.post('/register', auth.register);
router.post('/login', auth.login);
router.get('/trips', trips.tripsList);
router.get('/trips/:tripCode', trips.tripsFindByCode);
// Viewing trips is public, but saving changes needs admin access.
router.post('/trips', requireAdmin, trips.tripsAddTrip);
router.put('/trips/:tripCode', requireAdmin, trips.tripsUpdateTrip);
router.delete('/trips/:tripCode', requireAdmin, trips.tripsDeleteTrip);
module.exports = router;
