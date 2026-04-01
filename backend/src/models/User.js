const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, index: true, lowercase: true },
    password: { type: String, required: true, select: false, minlength: 8 },
    role: { type: String, enum: ['candidate', 'company'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);