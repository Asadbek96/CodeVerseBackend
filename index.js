const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')

const tasksRoutes = require('./routes/tasksRoutes')
const errorHandler = require('./middlewares/errorHandler')
const authRoutes = require('./routes/authRoutes')
const submissionsRoutes = require('./routes/submissionsRoutes')
const leaderboardRoutes = require('./routes/leaderboardRoutes')

const app = express()
app.use(cors())

require('dotenv').config()


app.use(bodyParser.json())
app.use(express.json())


app.use('/api/auth', authRoutes)
app.use('/api/submit', submissionsRoutes)
app.use('/api/leaderboard', leaderboardRoutes)

app.use(errorHandler)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log('GEMINI_API_KEY:', process.env.GEMINI_API_KEY)

  console.log(`Server running on port ${PORT}`)
})
