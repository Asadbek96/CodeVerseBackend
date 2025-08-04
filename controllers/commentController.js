const fs = require('fs')
const path = require('path')
const commentsPath = path.join(__dirname, '../data/comments.json')

const readCommentsFile = () => {
  try {
    const data = fs.readFileSync(commentsPath, 'utf8')
    return JSON.parse(data)
  } catch (err) {
    return []
  }
}

const writeCommentsFile = comments => {
  fs.writeFileSync(commentsPath, JSON.stringify(comments, null, 2))
}

module.exports = app => {

  app.get('/tasks/:taskId/comments', (req, res) => {
    const comments = readCommentsFile()
    const taskComments = comments.filter(c => c.taskId === req.params.taskId)
    res.json(taskComments)
  })


  app.post('/tasks/:taskId/comments', (req, res) => {
    const comments = readCommentsFile()
    const newComment = {
      id: Date.now().toString(),
      taskId: req.params.taskId,
      userId: req.body.userId,
      text: req.body.text,
      createdAt: new Date().toISOString()
    }
    comments.push(newComment)
    writeCommentsFile(comments)
    res.status(201).json({ message: 'Комментарий добавлен', comment: newComment })
  })


  app.delete('/comments/:id', (req, res) => {
    const comments = readCommentsFile()
    const filteredComments = comments.filter(c => c.id !== req.params.id)
    if (comments.length === filteredComments.length) {
      return res.status(404).json({ message: 'Комментарий не найден' })
    }
    writeCommentsFile(filteredComments)
    res.status(204).end()
  })
}