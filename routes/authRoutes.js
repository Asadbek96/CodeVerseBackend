const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')

// POST /api/auth/register
router.post('/register', authController.registerUser)
router.post('/login', authController.loginUser)
router.get('/profile', authController.getProfile)


module.exports = router
