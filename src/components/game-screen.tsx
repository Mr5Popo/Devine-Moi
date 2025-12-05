'use client'

import { useState, useEffect, useCallback } from 'react'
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
  Timer
} from 'lucide-react'
import { 
  GameState, 
  GamePlayer, 
  GameQuestion, 
  GameWord,
  getRandomWord,
  getCategoryById 
} from '@/lib/game-data'

interface GameScreenProps {
  config: {
    playerCount: number
    roundTime: number
    roundCount: number
    category: string
  }
  playerNames: string[]
  onGameEnd: (results: { players: GamePlayer[], winner: string }) => void
  onBackToMenu: () => void
}

export default function GameScreen({ config, playerNames, onGameEnd, onBackToMenu }: GameScreenProps) {
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState('')
  const [playerRole, setPlayerRole] = useState<'leader' | 'guesser'>('guesser')
  const [showWord, setShowWord] = useState(false)
  const [gamePhase, setGamePhase] = useState<'setup' | 'playing' | 'round-end' | 'game-end'>('setup')

  // Initialize game
  const initializeGame = useCallback(() => {
    const players: GamePlayer[] = playerNames.map((name, index) => ({
      id: `player-${index}`,
      name,
      score: 0,
      isLeader: index === 0
    }))

    const category = getCategoryById(config.category)
    const currentWord = getRandomWord(config.category)

    setGameState({
      id: `game-${Date.now()}`,
      players,
      currentRound: 1,
      currentLeaderIndex: 0,
      currentWord,
      timeRemaining: config.roundTime,
      isGameActive: true,
      questions: [],
      config
    })

    setPlayerRole(0 === 0 ? 'leader' : 'guesser')
    setGamePhase('playing')
    setShowWord(false)
  }, [playerNames, config])

  // Timer effect
  useEffect(() => {
    if (!gameState || !gameState.isGameActive || gamePhase !== 'playing') return

    const timer = setInterval(() => {
      setGameState(prev => {
        if (!prev) return null
        
        const newTimeRemaining = prev.timeRemaining - 1
        
        if (newTimeRemaining <= 0) {
          // Time's up - move to next round or end game
          if (prev.currentRound >= config.roundCount) {
            setGamePhase('game-end')
            return { ...prev, isGameActive: false, timeRemaining: 0 }
          } else {
            setGamePhase('round-end')
            return { ...prev, isGameActive: false, timeRemaining: 0 }
          }
        }
        
        return { ...prev, timeRemaining: newTimeRemaining }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [gameState, gamePhase, config.roundCount])

  // Handle question submission
  const handleQuestionSubmit = () => {
    if (!currentQuestion.trim() || !gameState) return

    const newQuestion: GameQuestion = {
      id: `q-${Date.now()}`,
      playerId: 'player-1', // Simplified for demo
      question: currentQuestion,
      answer: Math.random() > 0.5 ? 'yes' : 'no', // Simplified logic
      timestamp: Date.now()
    }

    setGameState(prev => prev ? {
      ...prev,
      questions: [...prev.questions, newQuestion]
    } : null)

    setCurrentQuestion('')
  }

  // Handle guess
  const handleGuess = (guess: string) => {
    if (!gameState || !gameState.currentWord) return

    const isCorrect = guess.toLowerCase() === gameState.currentWord.text.toLowerCase()
    
    if (isCorrect) {
      // Award point to the guesser
      setGameState(prev => prev ? {
        ...prev,
        players: prev.players.map(p => 
          p.id === 'player-1' ? { ...p, score: p.score + 1 } : p
        ),
        isGameActive: false
      } : null)

      setTimeout(() => {
        if (gameState.currentRound >= config.roundCount) {
          setGamePhase('game-end')
        } else {
          setGamePhase('round-end')
        }
      }, 2000)
    }
  }

  // Calculate progress
  const timeProgress = gameState ? ((config.roundTime - gameState.timeRemaining) / config.roundTime) * 100 : 0

  if (gamePhase === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>Préparation du Jeu</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={initializeGame} className="w-full">
              Commencer la Partie
            </Button>
            <Button variant="outline" onClick={onBackToMenu} className="w-full">
              Retour au Menu
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gamePhase === 'game-end' && gameState) {
    const winner = gameState.players.reduce((prev, current) => 
      prev.score > current.score ? prev : current
    )

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Trophy className="w-6 h-6 text-yellow-500" />
              Partie Terminée !
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <h3 className="text-xl font-bold text-purple-800 mb-2">
                🏆 {winner.name} gagne !
              </h3>
              <p className="text-sm text-gray-600">
                Score: {winner.score} points
              </p>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold">Scores finaux:</h4>
              {gameState.players.map(player => (
                <div key={player.id} className="flex justify-between items-center">
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {player.name}
                  </span>
                  <Badge variant={player.id === winner.id ? "default" : "secondary"}>
                    {player.score} pts
                  </Badge>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Button onClick={() => setGamePhase('setup')} className="flex-1">
                Nouvelle Partie
              </Button>
              <Button variant="outline" onClick={onBackToMenu} className="flex-1">
                Menu Principal
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!gameState) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Header */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Badge variant="outline">
                  Manche {gameState.currentRound}/{config.roundCount}
                </Badge>
                <Badge variant="outline">
                  <Users className="w-3 h-3 mr-1" />
                  {config.playerCount} joueurs
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Timer className="w-4 h-4" />
                <span className="font-mono">{gameState.timeRemaining}s</span>
              </div>
            </div>
            
            <Progress value={timeProgress} className="h-2" />
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Leader:</span>
                <Badge>{gameState.players[gameState.currentLeaderIndex]?.name}</Badge>
              </div>
              <div className="flex gap-2">
                {gameState.players.map(player => (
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
                
                {showWord && (
                  <div className="space-y-4">
                    <div className="text-2xl font-bold text-purple-800 p-4 bg-purple-100 rounded-lg">
                      {gameState.currentWord?.text}
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Indices:</h4>
                      {gameState.currentWord?.hints.map((hint, index) => (
                        <Badge key={index} variant="secondary" className="mr-2">
                          {hint}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Guesser View */}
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
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleGuess((e.target as HTMLInputElement).value)
                      ;(e.target as HTMLInputElement).value = ''
                    }
                  }}
                />
              </div>

              <ScrollArea className="h-48 w-full border rounded-lg p-2">
                <div className="space-y-2">
                  {gameState.questions.map((question) => (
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
        </div>

        {/* Game Controls */}
        <Card>
          <CardContent className="p-4">
            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={onBackToMenu}>
                Quitter la Partie
              </Button>
              {gamePhase === 'round-end' && (
                <Button onClick={() => {
                  // Move to next round
                  setGameState(prev => prev ? {
                    ...prev,
                    currentRound: prev.currentRound + 1,
                    currentLeaderIndex: (prev.currentLeaderIndex + 1) % prev.players.length,
                    currentWord: getRandomWord(config.category),
                    timeRemaining: config.roundTime,
                    isGameActive: true,
                    questions: []
                  } : null)
                  setGamePhase('playing')
                }}>
                  Manche Suivante
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}