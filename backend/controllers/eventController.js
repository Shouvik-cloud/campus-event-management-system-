const Event = require('../models/Event');
const User = require('../models/User');

const createEvent = async (req, res) => {
    try {
        const { title, description, date, time, venue } = req.body;
        const event = await Event.create({
            title, description, date, time, venue,
            organizerId: req.user.id
        });
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEvents = async (req, res) => {
    try {
        let where = {};
        if (req.user.role === 'student') {
            where.status = 'approved';
        } else if (req.user.role === 'organizer') {
            where.organizerId = req.user.id;
        }

        const events = await Event.findAll({ 
            where, 
            include: [{ model: User, as: 'organizer', attributes: ['name', 'email'] }] 
        });
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEventById = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id, {
            include: [{ model: User, as: 'organizer', attributes: ['name', 'email'] }]
        });
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.status(200).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateEventStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const event = await Event.findByPk(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        
        event.status = status;
        await event.save();
        res.status(200).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createEvent, getEvents, getEventById, updateEventStatus };
