'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Clock,
  Users,
  MessageCircle,
  Eye,
  EyeOff,
  Send,
  Trophy,
  User,
  Timer,
  Copy,
  ArrowLeft
} from 'lucide-react'
import { useSocket } from '@/hooks/use-socket'

interface GameRoomProps {
  config: {
    playerCount: number
    roundTime: number
    roundCount: number
    category: string
  }
  playerName: string
  onBackToMenu: () => void
  onGameEnd: (results: any) => void
}

export default function GameRoom({ config, playerName, onBackToMenu, onGameEnd }: GameRoomProps) {
  const [gamePhase, setGamePhase] = useState<'room' | 'playing' | 'finished'>('room')
  const [currentQuestion, setCurrentQuestion] = useState('')
  const [currentGuess, setCurrentGuess] = useState('')
  const [showWord, setShowWord] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(config.roundTime)
  const [roomId, setRoomId] = useState<string | null>(null)

  const { socket, connected, room, error, createRoom, joinRoom, startGame, askQuestion, answerQuestion, makeGuess, timeUp, setRoom } = useSocket()
  const [pendingQuestion, setPendingQuestion] = useState<{ id: string, question: string, playerName: string } | null>(null)

  // Set up socket event listeners
  useEffect(() => {
    if (!socket) return

    socket.on('room-created', (data) => {
      setRoom(data.room)
      setRoomId(data.roomId)
      setGamePhase('room')
    })

    socket.on('joined-room', (data) => {
      setRoom(data.room)
      setRoomId(data.roomId)
      setGamePhase('room')
    })

    socket.on('player-joined', (data) => {
      setRoom(data.room)
    })

    socket.on('player-left', (data) => {
      setRoom(data.room)
    })

    socket.on('game-started', (data) => {
      setRoom(data.room)
      setGamePhase('playing')
      setTimeRemaining(config.roundTime)
      startTimer()
    })

    socket.on('question-asked', (data) => {
      // Leader receives question to answer
      if (isLeader) {
        setPendingQuestion({
          id: data.question.id,
          question: data.question.question,
          playerName: data.question.playerName || 'Joueur'
        })
      }
    })

    socket.on('question-answered', (data) => {
      // Update room with answered question
      setRoom(data.room)
      setPendingQuestion(null)
    })

    socket.on('guess-correct', (data) => {
      console.log('Guess correct:', data)
      setRoom(prev => prev ? { ...prev, scores: data.scores } : null)
    })

    socket.on('guess-incorrect', () => {
      setCurrentGuess('')
    })

    socket.on('time-up', (data) => {
      console.log('Time up:', data)
    })

    socket.on('next-round', (data) => {
      setRoom(data.room)
      setGamePhase('playing')
      setTimeRemaining(config.roundTime)
      startTimer()
    })

    socket.on('game-finished', (data) => {
      setGamePhase('finished')
      onGameEnd(data)
    })

    return () => {
      socket.off('room-created')
      socket.off('joined-room')
      socket.off('player-joined')
      socket.off('player-left')
      socket.off('game-started')
      socket.off('question-asked')
      socket.off('question-answered')
      socket.off('guess-correct')
      socket.off('guess-incorrect')
      socket.off('time-up')
      socket.off('next-round')
      socket.off('game-finished')
    }
  }, [socket, config.roundTime, onGameEnd])

  // Timer logic
  const startTimer = () => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          timeUp(roomId!)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }

  // Create room
  const handleCreateRoom = () => {
    createRoom(playerName, config)
  }

  // Join room
  const handleJoinRoom = () => {
    const inputRoomId = prompt('Entrez le code de la salle:')
    if (inputRoomId) {
      joinRoom(inputRoomId, playerName)
    }
  }

  // Start game
  const handleStartGame = () => {
    if (room && room.players.length >= 2) {
      startGame(room.id)
    }
  }

  // Submit question
  const handleQuestionSubmit = () => {
    if (currentQuestion.trim() && room) {
      askQuestion(room.id, currentQuestion)
      setCurrentQuestion('')
    }
  }

  // Submit guess
  const handleGuessSubmit = () => {
    if (currentGuess.trim() && room) {
      makeGuess(room.id, currentGuess)
      setCurrentGuess('')
    }
  }

  // Answer question (leader only)
  const handleAnswerQuestion = (answer: 'yes' | 'no') => {
    if (pendingQuestion && room) {
      answerQuestion(room.id, pendingQuestion.id, answer)
      setPendingQuestion(null)
    }
  }

  // Copy room code
  const copyRoomCode = () => {
    if (roomId) {
      navigator.clipboard.writeText(roomId)
      alert('Code de la salle copié!')
    }
  }

  const currentPlayer = room?.players.find(p => p.socketId === socket?.id)
  const isLeader = currentPlayer?.isLeader || false
  const timeProgress = ((config.roundTime - timeRemaining) / config.roundTime) * 100

  if (!connected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p>Connexion au serveur de jeu...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gamePhase === 'room' && room) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={onBackToMenu}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-purple-800">Salle d'Attente</h1>
              <p className="text-purple-600">Code: {roomId}</p>
            </div>
          </div>

          {/* Room Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Informations de la partie</span>
                <Button variant="outline" size="sm" onClick={copyRoomCode}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copier le code
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-600">Catégorie:</span>
                  <p className="font-medium">{room.category}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Manches:</span>
                  <p className="font-medium">{room.maxRounds}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Durée/manche:</span>
                  <p className="font-medium">{room.roundTime}s</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Joueurs:</span>
                  <p className="font-medium">{room.players.length}/{config.playerCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Players */}
          <Card>
            <CardHeader>
              <CardTitle>Joueurs ({room.players.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {room.players.map((player) => (
                  <div key={player.id} className="flex items-center justify-between p-2 bg-purple-50 rounded">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span className="font-medium">{player.name}</span>
                      {player.isLeader && <Badge variant="default">Leader</Badge>}
                    </div>
                    <Badge variant="outline">{player.score} pts</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-4">
            {room.players.length >= 2 && (
              <Button onClick={handleStartGame} className="flex-1 bg-purple-600 hover:bg-purple-700">
                Commencer la partie
              </Button>
            )}
            <Button variant="outline" onClick={onBackToMenu} className="flex-1">
              Quitter
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (gamePhase === 'playing' && room && currentPlayer) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Header */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    Manche {room.currentRound}/{room.maxRounds}
                  </Badge>
                  <Badge variant="outline">
                    <Users className="w-3 h-3 mr-1" />
                    {room.players.length} joueurs
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Timer className="w-4 h-4" />
                  <span className="font-mono">{timeRemaining}s</span>
                </div>
              </div>

              <Progress value={timeProgress} className="h-2" />

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Leader:</span>
                  <Badge>{room.players.find(p => p.id === room.currentLeader)?.name}</Badge>
                </div>
                <div className="flex gap-2">
                  {room.players.map(player => (
                    <div key={player.id} className="text-center">
                      <div className="text-xs text-gray-600">{player.name}</div>
                      <Badge variant="outline">{player.score}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Game Area */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Leader View */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Vue du Leader
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLeader ? (
                  <div className="space-y-4">
                    <div className="text-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowWord(!showWord)}
                        className="mb-4"
                      >
                        {showWord ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                        {showWord ? 'Cacher' : 'Voir'} le mot
                      </Button>

                      {showWord && room.currentWord && (
                        <div className="text-2xl font-bold text-purple-800 p-4 bg-purple-100 rounded-lg">
                          {room.currentWord}
                        </div>
                      )}
                    </div>

                    {/* Pending Question for Leader */}
                    {pendingQuestion && (
                      <div className="border-2 border-purple-500 rounded-lg p-4 bg-purple-50 animate-pulse">
                        <p className="text-sm text-gray-600 mb-2">🙋 Question de {pendingQuestion.playerName}:</p>
                        <p className="font-semibold text-purple-900 mb-3">{pendingQuestion.question}</p>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleAnswerQuestion('yes')}
                            className="flex-1 bg-green-600 hover:bg-green-700"
                          >
                            ✓ Oui
                          </Button>
                          <Button
                            onClick={() => handleAnswerQuestion('no')}
                            className="flex-1 bg-red-600 hover:bg-red-700"
                          >
                            ✗ Non
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Questions History for Leader */}
                    <div className="text-left">
                      <h4 className="font-semibold mb-2 text-sm">Historique des questions:</h4>
                      <ScrollArea className="h-32 border rounded-lg p-2">
                        <div className="space-y-1">
                          {room.questions.length === 0 ? (
                            <p className="text-xs text-gray-500">Aucune question encore...</p>
                          ) : (
                            room.questions.map((q) => (
                              <div key={q.id} className="text-xs flex items-start gap-1">
                                <span className="font-medium">Q:</span> {q.question}
                                <Badge
                                  variant={q.answer === 'yes' ? 'default' : 'destructive'}
                                  className="ml-auto text-xs"
                                >
                                  {q.answer === 'yes' ? 'Oui' : 'Non'}
                                </Badge>
                              </div>
                            ))
                          )}
                        </div>
                      </ScrollArea>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500">
                    <EyeOff className="w-8 h-8 mx-auto mb-2" />
                    <p>Seul le leader peut voir le mot</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Guesser View */}
            {!isLeader && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Zone de Questions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Posez une question (oui/non)..."
                      value={currentQuestion}
                      onChange={(e) => setCurrentQuestion(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleQuestionSubmit()}
                    />
                    <Button onClick={handleQuestionSubmit} size="icon">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Essayez de deviner:</h4>
                    <Input
                      placeholder="Votre réponse..."
                      value={currentGuess}
                      onChange={(e) => setCurrentGuess(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleGuessSubmit()
                        }
                      }}
                    />
                    <Button onClick={handleGuessSubmit} className="w-full">
                      Deviner
                    </Button>
                  </div>

                  <ScrollArea className="h-48 w-full border rounded-lg p-2">
                    <div className="space-y-2">
                      {room.questions.map((question) => (
                        <div key={question.id} className="text-sm">
                          <span className="font-medium">Q:</span> {question.question}
                          <Badge
                            variant={question.answer === 'yes' ? 'default' : 'destructive'}
                            className="ml-2"
                          >
                            {question.answer}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Game Controls */}
          <Card>
            <CardContent className="p-4">
              <div className="flex justify-center">
                <Button variant="outline" onClick={onBackToMenu}>
                  Quitter la Partie
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Initial state - create or join room
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Rejoindre une Partie</CardTitle>
          <p className="text-gray-600">Bienvenue, {playerName}!</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleCreateRoom} className="w-full bg-purple-600 hover:bg-purple-700">
            Créer une nouvelle salle
          </Button>
          <Button variant="outline" onClick={handleJoinRoom} className="w-full">
            Rejoindre une salle
          </Button>
          <Button variant="ghost" onClick={onBackToMenu} className="w-full">
            Retour au menu
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}