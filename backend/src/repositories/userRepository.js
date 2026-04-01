const User = require('../models/User');

const createUser = (userData) => {
    return User.create(userData);
};

const findUserByEmail = (email) => {
    return User.findOne({ email });
};

const findById = (userId) => {
    return User.findById(userId);
};

const findUserByEmailWithPassword = (email) => {
    return User.findOne({ email }).select('+password');
};

module.exports = {
    createUser,
    findUserByEmail,
    findById,
    findUserByEmailWithPassword
};