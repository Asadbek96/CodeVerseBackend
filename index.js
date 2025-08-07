const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const http = require('http')

const setupSocket = require('./socketServer')

const tasksRoutes = require('./routes/tasksRoutes')
const errorHandler = require('./middlewares/errorHandler')
const authRoutes = require('./routes/authRoutes')
const submissionsRoutes = require('./routes/submissionsRoutes')
const profileRoutes = require('./routes/profileRoutes')
const leaderboardRoutes = require('./routes/leaderboardRoutes')
const battleRoutes = require('./routes/battleTaskRoutes')

const app = express()
app.use(cors())

require('dotenv').config()

const server = http.createServer(app)

app.use(bodyParser.json())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/submit', submissionsRoutes)
app.use('/api/leaderboard', leaderboardRoutes)
app.use('/api/tasks', tasksRoutes)
app.use('/api/profile', profileRoutes)
app.use('/api/battle', battleRoutes)


setupSocket(server)

app.use(errorHandler)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log('GEMINI_API_KEY:', process.env.GEMINI_API_KEY)

  console.log(`Server running on port ${PORT}`)
})
