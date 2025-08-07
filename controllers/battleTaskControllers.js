// battleControllers.js
const db = require('../config/db')

// Создать новую запись о результате баттла
exports.createBattle = async (req, res) => {
  const { battle_id, task_id, winner_id, loser_id, draw } = req.body

  try {
    const result = await db.query(
      `INSERT INTO battle_results (battle_id, task_id, winner_id, loser_id, draw, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING *`,
      [battle_id, task_id, winner_id, loser_id, draw]
    )

    res.status(201).json(result.rows[0])
  } catch (err) {
    console.error('Ошибка при создании баттла:', err)
    res.status(500).json({ error: 'Внутренняя ошибка сервера' })
  }
}

// Получить все задания
exports.getTasks = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM battle_tasks ORDER BY difficulty'
    )
    res.json(result.rows)
  } catch (err) {
    console.error('Ошибка при получении заданий:', err)
    res.status(500).json({ error: 'Внутренняя ошибка сервера' })
  }
}

// Получить историю баттлов
exports.getBattleHistory = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT br.*, bt.title AS task_title
      FROM battle_results br
      JOIN battle_tasks bt ON br.task_id = bt.id
      ORDER BY br.created_at DESC
    `)
    res.json(result.rows)
  } catch (err) {
    console.error('Ошибка при получении истории баттлов:', err)
    res.status(500).json({ error: 'Внутренняя ошибка сервера' })
  }
}
