const Joi = require('joi')

const createJobSchema = Joi.object({
    title: Joi.string().trim().min(3).max(100).required(),
    description: Joi.string().trim().required(),
    location: Joi.string().trim().required(),
    salary: Joi.number().min(0),
    status: Joi.string().valid('open', 'closed')
})

const updateJobSchema = Joi.object({
    title: Joi.string().trim().min(3).max(100),
    description: Joi.string().trim(),
    location: Joi.string().trim(),
    salary: Joi.number().min(0),
    status: Joi.string().valid('open', 'closed')
}).min(1)

module.exports = { createJobSchema, updateJobSchema }