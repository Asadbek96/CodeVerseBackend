const db = require('../config/db')

// Получить профиль по id
exports.getProfile = async (req, res) => {
  const { id } = req.params
  try {
    const result = await db.query('SELECT * FROM users WHERE id = $1', [
      id,
    ])
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Профиль не найден' })
    }
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}


// Обновить профиль
exports.updateProfile = async (req, res) => {
  const { id } = req.params
  const { name, email, age } = req.body
  try {
    const result = await pool.query(
      'UPDATE users SET name = $1, email = $2, age = $3 WHERE id = $4 RETURNING *',
      [name, email, age, id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Профиль не найден' })
    }
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

// Удалить профиль
exports.deleteProfile = async (req, res) => {
  const { id } = req.params
  try {
    const result = await pool.query(
      'DELETE FROM profiles WHERE id = $1 RETURNING *',
      [id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Профиль не найден' })
    }
    res.json({ message: 'Профиль удалён' })
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}
