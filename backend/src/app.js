const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const errorHandler = require('./middlewares/errorHandler')
const { apiLimiter } = require('./config/rateLimit')

const app = express()

app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.use('/api', apiLimiter)

const authRoute = require('./routes/authRoute')
const companyRoute = require('./routes/companyRoute')
const jobRoute = require('./routes/jobRoute')
const applicationRoute = require('./routes/applicationRoute')

app.use('/api/auth', authRoute)
app.use('/api/companies', companyRoute)
app.use('/api/jobs', jobRoute)
app.use('/api/applications', applicationRoute)

app.use(errorHandler)

module.exports = app