const express = require('express')
const router = express.Router()
const { registerUser, loginUser, refreshToken } = require('../controllers/authController')
const { registerSchema, loginSchema } = require('../validations/authValidation')
const valid = require('../middlewares/validate')
const { authLimiter } = require('../config/rateLimit')

router.post('/register', authLimiter, valid(registerSchema), registerUser)
router.post('/login', authLimiter,valid(loginSchema), loginUser)
router.post('/refresh', refreshToken)

module.exports = router