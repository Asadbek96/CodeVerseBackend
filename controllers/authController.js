const db = require('../config/db') // твоя настройка БД
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const saltRounds = 10
const JWT_SECRET = process.env.JWT_SECRET || 'K82jfls8@Lm!23Zpo9Wq#b!2rW3xZ1V'

// 📌 РЕГИСТРАЦИЯ
exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Все поля обязательны' })
  }

  try {
    // Проверяем, есть ли пользователь
    const result = await db.query('SELECT * FROM users WHERE email = $1', [
      email,
    ])

    if (result.rows.length > 0) {
      return res.status(409).json({ message: 'Пользователь уже существует' })
    }

    // Хешируем пароль
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    // Вставляем нового пользователя
    await db.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3)',
      [name, email, hashedPassword]
    )

    res.status(201).json({ message: 'Пользователь успешно зарегистрирован' })
  } catch (error) {
    console.error('Ошибка при регистрации:', error)
    res.status(500).json({ message: 'Внутренняя ошибка сервера' })
  }
}

// 📌 ЛОГИН
exports.loginUser = async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email и пароль обязательны' })
  }

  try {
    // Находим пользователя
    const result = await db.query('SELECT * FROM users WHERE email = $1', [
      email,
    ])
    const user = result.rows[0]

    if (!user) {
      return res.status(401).json({ message: 'Неверный email или пароль' })
    }

    // Проверяем пароль
    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Неверный email или пароль' })
    }

    // Генерируем токен
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: '30d',
    })

    // 💥 Вот тут! Возвращаем ИМЯ и токен
    res.status(200).json({
      message: 'Вход выполнен успешно',
      name: user.username, // <<< Вот, не забудь, у тебя колонка называется `username`
      token: token,
    })
  } catch (error) {
    console.error('Ошибка при входе:', error)
    res.status(500).json({ message: 'Внутренняя ошибка сервера' })
  }
}
