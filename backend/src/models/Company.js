const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String },
    location: { type: String, required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

companySchema.index({ owner: 1 })
companySchema.index({ location: 1 })
companySchema.index({ name: 'text' })

module.exports = mongoose.model('Company', companySchema);