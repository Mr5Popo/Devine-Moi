// Shared types for game logic between client and server

export interface Player {
    id: string
    name: string
    socketId: string
    isLeader: boolean
    score: number
}

export interface Question {
    id: string
    playerId: string
    playerName?: string
    question: string
    answer: 'yes' | 'no' | 'pending'
    timestamp: number
}

export interface GameRoom {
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

export interface GameConfig {
    playerCount: number
    roundTime: number
    roundCount: number
    category: string
}

// Socket Events
export interface SocketEvents {
    // Client -> Server
    'create-room': { playerName: string; config: GameConfig }
    'join-room': { roomId: string; playerName: string }
    'start-game': { roomId: string }
    'ask-question': { roomId: string; question: string }
    'answer-question': { roomId: string; questionId: string; answer: 'yes' | 'no' }
    'make-guess': { roomId: string; guess: string }
    'time-up': { roomId: string }

    // Server -> Client
    'room-created': { roomId: string; room: GameRoom }
    'joined-room': { roomId: string; room: GameRoom }
    'player-joined': { room: GameRoom; playerName: string }
    'player-left': { room: GameRoom; playerName: string }
    'game-started': { room: GameRoom }
    'question-asked': { question: Question; room: GameRoom }
    'question-answered': { question: Question; room: GameRoom }
    'guess-correct': { playerName: string; word: string; scores: Record<string, number> }
    'guess-incorrect': { guess: string }
    'round-time-up': { word: string; wasNotGuessed: boolean }
    'next-round': { room: GameRoom; leaderName: string }
    'game-finished': { winner: Player; finalScores: Record<string, number>; players: Player[] }
    'error': { message: string }
    'timer-tick': { timeRemaining: number }
}
