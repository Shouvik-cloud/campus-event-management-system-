const Feedback = require('../models/Feedback');
const Registration = require('../models/Registration');
const User = require('../models/User');

const submitFeedback = async (req, res) => {
    try {
        const { eventId, rating, comment } = req.body;
        const registration = await Registration.findOne({
            where: { eventId, studentId: req.user.id }
        });
        if (!registration) {
            return res.status(400).json({ message: 'Must be registered to give feedback' });
        }

        const feedback = await Feedback.create({
            eventId, studentId: req.user.id, rating, comment
        });
        res.status(201).json(feedback);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEventFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.findAll({
            where: { eventId: req.params.eventId },
            include: [{ model: User, as: 'student', attributes: ['name'] }]
        });
        res.status(200).json(feedback);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { submitFeedback, getEventFeedback };
