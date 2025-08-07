const express = require('express')
const router = express.Router()
const taskController = require('../controllers/tasksController')

// GET /tasks — получить все задачи
router.get('/', taskController.getAllTasks)

// GET /tasks/:id — получить задачу по ID
router.get('/:id', taskController.getTaskById)

// POST /tasks — создать новую задачу
router.post('/', taskController.createTask)

// PUT /tasks/:id — обновить задачу по ID
router.put('/:id', taskController.updateTask)

// DELETE /tasks/:id — удалить задачу по ID
router.delete('/:id', taskController.deleteTask)

// POST /tasks/check — проверить код задачи с помощью Gemini
router.post('/check', taskController.checkTaskCode)



module.exports = router
