const express = require('express')
const router = express.Router()
const tasksController = require('../controllers/tasksController')

// Получить все задачи
router.get('/', tasksController.getAllTasks)

// Получить задачу по ID
router.get('/:id', tasksController.getTaskById)

// Создать новую задачу
router.post('/', tasksController.createTask)

// Обновить задачу
router.put('/:id', tasksController.updateTask)

// Удалить задачу
router.delete('/:id', tasksController.deleteTask)

router.post('/:id/check', tasksController.checkTaskCode)


module.exports = router
