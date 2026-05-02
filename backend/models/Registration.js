const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');
const Event = require('./Event');

const Registration = sequelize.define('Registration', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    attendance: {
        type: DataTypes.ENUM('pending', 'present', 'absent'),
        defaultValue: 'pending'
    }
}, {
    indexes: [
        {
            unique: true,
            fields: ['eventId', 'studentId']
        }
    ]
});

// Relationships
Event.hasMany(Registration, { foreignKey: 'eventId' });
Registration.belongsTo(Event, { foreignKey: 'eventId' });

User.hasMany(Registration, { foreignKey: 'studentId' });
Registration.belongsTo(User, { foreignKey: 'studentId', as: 'student' });

module.exports = Registration;
