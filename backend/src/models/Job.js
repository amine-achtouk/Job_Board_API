const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    location: { type: String, required: true},
    salary: { type: Number },
    status: { type: String, enum: ['open', 'closed'], default: 'open' },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true }
}, { timestamps: true });

jobSchema.index({ location: 1, status: 1 });
jobSchema.index({ salary: 1, status: 1 });
jobSchema.index({ company: 1 })
jobSchema.index({ title: 'text', description: 'text' })

module.exports = mongoose.model('Job', jobSchema);