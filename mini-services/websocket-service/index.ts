import { createServer } from 'http'
import { Server } from 'socket.io'

const server = createServer()
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
})

interface GameRoom {
  id: string
  players: Player[]
  gameState: 'waiting' | 'playing' | 'finished'
  currentRound: number
  currentLeader: string | null
  currentWord: string | null
  roundTime: number
  maxRounds: number
  category: string
  questions: Question[]
  scores: Record<string, number>
}

interface Player {
  id: string
  name: string
  socketId: string
  isLeader: boolean
  score: number
}

interface Question {
  id: string
  playerId: string
  question: string
  answer: 'yes' | 'no' | 'pending'
  timestamp: number
}

const rooms = new Map<string, GameRoom>()

const gameWords = {
  celebrities: [
    'Taylor Swift', 'Cristiano Ronaldo', 'Oprah Winfrey', 'Elon Musk',
    'Beyoncé', 'Leonardo DiCaprio', 'Rihanna', 'Dwayne Johnson'
  ],
  anime: [
    'Naruto Uzumaki', 'Goku', 'Luffy', 'Sailor Moon',
    'Light Yagami', 'Eren Yeager', 'Edward Elric', 'Spike Spiegel'
  ],
  movies: [
    'Harry Potter', 'Iron Man', 'Darth Vader', 'Indiana Jones',
    'James Bond', 'Forrest Gump', 'Walter White', 'Jon Snow'
  ],
  sports: [
    'Lionel Messi', 'Serena Williams', 'Michael Jordan', 'Usain Bolt',
    'Roger Federer', 'LeBron James', 'Simone Biles', 'Tom Brady'
  ],
  history: [
    'Napoléon Bonaparte', 'Marie Curie', 'Albert Einstein', 'Cleopatre',
    'Jules César', 'Leonard de Vinci', 'Martin Luther King', 'Jeanne d\'Arc'
  ],
  videogames: [
    'Mario', 'Master Chief', 'Kratos', 'Link',
    'Lara Croft', 'Solid Snake', 'Pikachu', 'Cloud Strife'
  ]
}

function getRandomWord(category: string): string {
  const words = gameWords[category as keyof typeof gameWords]
  if (!words) return 'Unknown'
  return words[Math.floor(Math.random() * words.length)]
}

function getNextLeader(room: GameRoom): string {
  const currentPlayerIndex = room.players.findIndex(p => p.id === room.currentLeader)
  const nextPlayerIndex = (currentPlayerIndex + 1) % room.players.length
  return room.players[nextPlayerIndex].id
}

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`)

  socket.on('create-room', (data: { playerName: string, config: any }) => {
    const roomId = Math.random().toString(36).substr(2, 9)
    const player: Player = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.playerName,
      socketId: socket.id,
      isLeader: true,
      score: 0
    }

    const room: GameRoom = {
      id: roomId,
      players: [player],
      gameState: 'waiting',
      currentRound: 1,
      currentLeader: player.id,
      currentWord: null,
      roundTime: data.config.roundTime || 90,
      maxRounds: data.config.roundCount || 5,
      category: data.config.category || 'celebrities',
      questions: [],
      scores: { [player.id]: 0 }
    }

    rooms.set(roomId, room)
    socket.join(roomId)

    socket.emit('room-created', { roomId, room })
    console.log(`Room created: ${roomId} by ${data.playerName}`)
  })

  socket.on('join-room', (data: { roomId: string, playerName: string }) => {
    const room = rooms.get(data.roomId)
    if (!room) {
      socket.emit('error', { message: 'Room not found' })
      return
    }

    if (room.gameState !== 'waiting') {
      socket.emit('error', { message: 'Game already started' })
      return
    }

    const player: Player = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.playerName,
      socketId: socket.id,
      isLeader: false,
      score: 0
    }

    room.players.push(player)
    room.scores[player.id] = 0
    socket.join(data.roomId)

    io.to(data.roomId).emit('player-joined', { room })
    socket.emit('joined-room', { roomId, room })

    console.log(`${data.playerName} joined room: ${data.roomId}`)
  })

  socket.on('start-game', (data: { roomId: string }) => {
    const room = rooms.get(data.roomId)
    if (!room) return

    room.gameState = 'playing'
    room.currentWord = getRandomWord(room.category)
    room.currentLeader = room.players[0].id
    room.players[0].isLeader = true

    io.to(data.roomId).emit('game-started', { room })
    console.log(`Game started in room: ${data.roomId}`)
  })

  socket.on('ask-question', (data: { roomId: string, question: string }) => {
    const room = rooms.get(data.roomId)
    if (!room || room.gameState !== 'playing') return

    const player = room.players.find(p => p.socketId === socket.id)
    if (!player || player.isLeader) return // Non-leaders only can ask

    const question: Question = {
      id: Math.random().toString(36).substr(2, 9),
      playerId: player.id,
      question: data.question,
      answer: 'pending',
      timestamp: Date.now()
    }

    room.questions.push(question)

    // Send question to leader only with player name
    const leader = room.players.find(p => p.isLeader)
    if (leader) {
      io.to(leader.socketId).emit('question-asked', {
        question: { ...question, playerName: player.name },
        room
      })
    }
  })

  socket.on('answer-question', (data: { roomId: string, questionId: string, answer: 'yes' | 'no' }) => {
    const room = rooms.get(data.roomId)
    if (!room || room.gameState !== 'playing') return

    const player = room.players.find(p => p.socketId === socket.id)
    if (!player || !player.isLeader) return // Only leader can answer

    // Find and update the question
    const question = room.questions.find(q => q.id === data.questionId)
    if (!question) return

    question.answer = data.answer

    // Broadcast answered question to all players
    io.to(data.roomId).emit('question-answered', { question, room })
  })

  socket.on('make-guess', (data: { roomId: string, guess: string }) => {
    const room = rooms.get(data.roomId)
    if (!room || room.gameState !== 'playing') return

    const player = room.players.find(p => p.socketId === socket.id)
    if (!player || player.isLeader) return

    const isCorrect = data.guess.toLowerCase() === room.currentWord?.toLowerCase()

    if (isCorrect) {
      player.score += 1
      room.scores[player.id] += 1

      io.to(data.roomId).emit('guess-correct', {
        playerName: player.name,
        word: room.currentWord,
        scores: room.scores
      })

      // Move to next round or end game
      setTimeout(() => {
        if (room.currentRound >= room.maxRounds) {
          room.gameState = 'finished'
          const winner = room.players.reduce((prev, current) =>
            prev.score > current.score ? prev : current
          )
          io.to(data.roomId).emit('game-finished', {
            winner,
            finalScores: room.scores,
            players: room.players
          })
        } else {
          // Next round
          room.currentRound += 1
          room.currentLeader = getNextLeader(room)
          room.currentWord = getRandomWord(room.category)
          room.questions = []

          // Update leader status
          room.players.forEach(p => p.isLeader = p.id === room.currentLeader)

          io.to(data.roomId).emit('next-round', {
            room,
            leaderName: room.players.find(p => p.id === room.currentLeader)?.name
          })
        }
      }, 2000)
    } else {
      socket.emit('guess-incorrect', { guess: data.guess })
    }
  })

  socket.on('time-up', (data: { roomId: string }) => {
    const room = rooms.get(data.roomId)
    if (!room || room.gameState !== 'playing') return

    io.to(data.roomId).emit('time-up', {
      word: room.currentWord,
      wasNotGuessed: true
    })

    setTimeout(() => {
      if (room.currentRound >= room.maxRounds) {
        room.gameState = 'finished'
        const winner = room.players.reduce((prev, current) =>
          prev.score > current.score ? prev : current
        )
        io.to(data.roomId).emit('game-finished', {
          winner,
          finalScores: room.scores,
          players: room.players
        })
      } else {
        room.currentRound += 1
        room.currentLeader = getNextLeader(room)
        room.currentWord = getRandomWord(room.category)
        room.questions = []

        room.players.forEach(p => p.isLeader = p.id === room.currentLeader)

        io.to(data.roomId).emit('next-round', {
          room,
          leaderName: room.players.find(p => p.id === room.currentLeader)?.name
        })
      }
    }, 2000)
  })

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`)

    // Remove player from all rooms
    rooms.forEach((room, roomId) => {
      const playerIndex = room.players.findIndex(p => p.socketId === socket.id)
      if (playerIndex !== -1) {
        const player = room.players[playerIndex]
        room.players.splice(playerIndex, 1)
        delete room.scores[player.id]

        if (room.players.length === 0) {
          rooms.delete(roomId)
        } else {
          io.to(roomId).emit('player-left', {
            playerName: player.name,
            room
          })
        }
      }
    })
  })
})

const PORT = 3003
server.listen(PORT, () => {
  console.log(`WebSocket service running on port ${PORT}`)
})