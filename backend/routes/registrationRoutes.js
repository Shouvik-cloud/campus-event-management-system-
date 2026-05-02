const express = require('express');
const router = express.Router();
const { 
    registerForEvent, 
    getMyRegistrations, 
    getEventRegistrations, 
    markAttendance 
} = require('../controllers/registrationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, authorize('student'), registerForEvent);

router.route('/my')
    .get(protect, authorize('student'), getMyRegistrations);

router.route('/event/:eventId')
    .get(protect, authorize('organizer', 'admin'), getEventRegistrations);

router.route('/:id/attendance')
    .put(protect, authorize('organizer', 'admin'), markAttendance);

module.exports = router;
