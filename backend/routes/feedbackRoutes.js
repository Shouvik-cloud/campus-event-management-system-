const express = require('express');
const router = express.Router();
const { submitFeedback, getEventFeedback } = require('../controllers/feedbackController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, submitFeedback);

router.route('/event/:eventId')
    .get(getEventFeedback);

module.exports = router;
