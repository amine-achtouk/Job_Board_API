const dotenv = require('dotenv')
dotenv.config()


const app = require('./app')
const connectDB = require('./config/db')
const { connectRedis } = require('./config/redis')

connectRedis()

const PORT = process.env.PORT || 5000

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
})