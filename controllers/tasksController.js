// controllers/taskController.js

const db = require('../config/db')
const { GoogleGenerativeAI } = require('@google/generative-ai')

// Инициализируем Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// Получить все задачи
exports.getAllTasks = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM tasks')
    res.status(200).json(result.rows)
  } catch (error) {
    console.error('Ошибка при получении всех задач:', error)
    res.status(500).json({ message: 'Внутренняя ошибка сервера' })
  }
}

// Получить задачу по ID
exports.getTaskById = async (req, res) => {
  const { id } = req.params
  try {
    const result = await db.query('SELECT * FROM tasks WHERE id = $1', [id])
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Задача не найдена' })
    }
    res.status(200).json(result.rows[0])
  } catch (error) {
    console.error('Ошибка при получении задачи:', error)
    res.status(500).json({ message: 'Внутренняя ошибка сервера' })
  }
}

// Создать новую задачу
exports.createTask = async (req, res) => {
  const { title, description, difficulty, tags, constraints } = req.body

  if (!title || !description || !difficulty) {
    return res
      .status(400)
      .json({ message: 'Поля title, description и difficulty обязательны' })
  }

  try {
    const result = await db.query(
      'INSERT INTO tasks (title, description, difficulty, tags, constraints) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, description, difficulty, tags, constraints]
    )
    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error('Ошибка при создании задачи:', error)
    res.status(500).json({ message: 'Внутренняя ошибка сервера' })
  }
}

// Обновить задачу
exports.updateTask = async (req, res) => {
  const { id } = req.params
  const { title, description, difficulty, tags, constraints } = req.body

  try {
    const result = await db.query(
      `
      UPDATE tasks
      SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        difficulty = COALESCE($3, difficulty),
        tags = COALESCE($4, tags),
        constraints = COALESCE($5, constraints)
      WHERE id = $6
      RETURNING *
      `,
      [title, description, difficulty, tags, constraints, id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Задача не найдена' })
    }

    res.status(200).json({ message: 'Задача обновлена', task: result.rows[0] })
  } catch (error) {
    console.error('Ошибка при обновлении задачи:', error)
    res.status(500).json({ message: 'Внутренняя ошибка сервера' })
  }
}

// Удалить задачу
exports.deleteTask = async (req, res) => {
  const { id } = req.params
  try {
    const result = await db.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING *',
      [id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Задача не найдена' })
    }
    res.status(200).json({ message: 'Задача удалена', task: result.rows[0] })
  } catch (error) {
    console.error('Ошибка при удалении задачи:', error)
    res.status(500).json({ message: 'Внутренняя ошибка сервера' })
  }
}

// Проверить код задачи с Gemini
exports.checkTaskCode = async (req, res) => {
  const { userCode } = req.body

  if (!userCode) {
    return res.status(400).json({ message: 'Поле userCode обязательно' })
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
    const result = await model.generateContent(userCode)
    const response = await result.response
    const text = response.text()

    res.status(200).json({ feedback: text })
  } catch (error) {
    console.error('Ошибка при проверке кода с Gemini:', error)
    res
      .status(500)
      .json({ message: 'Ошибка при обращении к Gemini', error: error.message })
  }
}
