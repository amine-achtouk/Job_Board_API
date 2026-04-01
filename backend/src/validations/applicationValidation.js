const Joi = require('joi')

const applySchema = Joi.object({
    coverLetter: Joi.string().trim().allow('').max(1000)
})

const updateStatusSchema = Joi.object({
    status: Joi.string().valid('pending', 'reviewed', 'accepted', 'rejected').required()
})

module.exports = { applySchema, updateStatusSchema }