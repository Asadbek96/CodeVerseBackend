// battleRoutes.js
const express = require('express')
const router = express.Router()
const battleControllers = require('../controllers/battleTaskControllers')

router.post('/battle', battleControllers.createBattle)
router.get('/tasks', battleControllers.getTasks)
router.get('/history', battleControllers.getBattleHistory)

module.exports = router
