const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');
const Event = require('./Event');

const Feedback = sequelize.define('Feedback', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1,
            max: 5
        }
    },
    comment: {
        type: DataTypes.TEXT,
        allowNull: false
    }
});

// Relationships
Event.hasMany(Feedback, { foreignKey: 'eventId' });
Feedback.belongsTo(Event, { foreignKey: 'eventId' });

User.hasMany(Feedback, { foreignKey: 'studentId' });
Feedback.belongsTo(User, { foreignKey: 'studentId', as: 'student' });

module.exports = Feedback;
