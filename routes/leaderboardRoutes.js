// routes/leaderboard.js
const express = require('express')
const router = express.Router()
const pool = require('../config/db')

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT username, score FROM users ORDER BY score DESC LIMIT 10`
    )
    res.json(result.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error fetching leaderboard' })
  }
})

module.exports = router
