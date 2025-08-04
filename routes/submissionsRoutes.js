// routes/submissions.js
const express = require('express')
const router = express.Router()
const pool = require('../config/db')

// POST /api/submit
router.post('/', async (req, res) => {
  const { userId, taskName, isCorrect, score } = req.body

  try {
    // 1) Добавляем сабмит
    await pool.query(
      `INSERT INTO submissions (user_id, task_name, is_correct, score)
       VALUES ($1, $2, $3, $4)`,
      [userId, taskName, isCorrect, score]
    )

    // 2) Если правильно — апдейтим баллы юзера
    if (isCorrect) {
      await pool.query(
        `UPDATE users
         SET score = score + $1
         WHERE id = $2`,
        [score, userId]
      )
    }

    res.status(200).json({ message: 'Submission saved!' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Something broke!' })
  }
})

module.exports = router
