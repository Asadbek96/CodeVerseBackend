// serverSocket.js
const { Server } = require('socket.io')
const db = require('./config/db')

let waitingPlayer = null
let battles = {} // battle_id => { players: [socket1, socket2], ... }

function setupSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: '*',
    },
  })

  io.on('connection', socket => {
    console.log('🔌 Игрок подключился')

    socket.on('disconnect', () => {
      if (waitingPlayer && waitingPlayer.socket === socket) {
        waitingPlayer = null
      }
    })

    socket.on('findBattle', async ({ userId }) => {
      if (!waitingPlayer) {
        waitingPlayer = { socket, userId }
        socket.emit('waiting')
      } else {
        const battleId = Date.now().toString()
        const players = [waitingPlayer.socket, socket]
        const userIds = [waitingPlayer.userId, userId]
        battles[battleId] = { players, userIds, currentTaskIndex: 0 }

        let tasksRes
        try {
          tasksRes = await db.query(
            'SELECT * FROM battle_tasks ORDER BY difficulty LIMIT 5'
          )
        } catch (err) {
          players.forEach(s =>
            s.emit('battleError', { message: 'Ошибка получения заданий' })
          )
          waitingPlayer = null
          return
        }

        const tasks = tasksRes.rows

        if (!tasks || tasks.length === 0) {
          players.forEach(s =>
            s.emit('battleError', { message: 'Нет заданий для баттла' })
          )
          waitingPlayer = null
          return
        }

        players.forEach((playerSocket, idx) => {
          playerSocket.join(battleId)
          playerSocket.emit('battleStart', {
            battleId,
            opponentId: userIds[1 - idx],
            task: tasks[0],
            taskIndex: 0,
            totalTasks: tasks.length,
          })
        })

        battles[battleId].tasks = tasks
        waitingPlayer = null
      }
    })

    socket.on('taskSolved', ({ battleId, userId }) => {
      const battle = battles[battleId]
      if (!battle) return

      battle.currentTaskIndex++
      const nextTask = battle.tasks[battle.currentTaskIndex]

      if (nextTask) {
        battle.players.forEach(s =>
          s.emit('nextTask', {
            task: nextTask,
            taskIndex: battle.currentTaskIndex,
            totalTasks: battle.tasks.length,
          })
        )
      } else {
        battle.players.forEach(s =>
          s.emit('battleFinished', { winnerId: userId })
        )
        // Здесь можно сохранить результат баттла в БД позже
        delete battles[battleId]
      }
    })
  })
}

module.exports = setupSocket
