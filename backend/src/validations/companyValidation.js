const Joi = require('joi')

const companySchema = Joi.object({
    name: Joi.string().trim().min(2).max(50).required(),
    description: Joi.string().trim().allow('').max(500),
    location: Joi.string().trim().required()
})

module.exports = { companySchema }