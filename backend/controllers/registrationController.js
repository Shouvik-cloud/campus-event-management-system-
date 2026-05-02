const Registration = require('../models/Registration');
const Event = require('../models/Event');
const User = require('../models/User');

const registerForEvent = async (req, res) => {
    try {
        const { eventId } = req.body;
        const event = await Event.findByPk(eventId);
        if (!event || event.status !== 'approved') {
            return res.status(400).json({ message: 'Event not available' });
        }

        const registration = await Registration.create({
            eventId,
            studentId: req.user.id
        });
        res.status(201).json(registration);
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ message: 'Already registered' });
        }
        res.status(500).json({ message: error.message });
    }
};

const getMyRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.findAll({
            where: { studentId: req.user.id },
            include: [{ model: Event }]
        });
        res.status(200).json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEventRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.findAll({
            where: { eventId: req.params.eventId },
            include: [{ model: User, as: 'student', attributes: ['name', 'email'] }]
        });
        res.status(200).json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const markAttendance = async (req, res) => {
    try {
        const { attendance } = req.body;
        const registration = await Registration.findByPk(req.params.id);
        if (!registration) return res.status(404).json({ message: 'Registration not found' });
        
        registration.attendance = attendance;
        await registration.save();
        res.status(200).json(registration);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerForEvent, getMyRegistrations, getEventRegistrations, markAttendance };
