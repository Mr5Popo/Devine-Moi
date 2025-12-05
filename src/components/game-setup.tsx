'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { 
  Users, 
  Clock, 
  Trophy, 
  ArrowLeft, 
  Play,
  Star,
  Settings
} from 'lucide-react'
import { gameCategories } from '@/lib/game-data'
import GameRoom from './game-room'

interface GameSetupProps {
  onBackToMenu: () => void
}

export default function GameSetup({ onBackToMenu }: GameSetupProps) {
  const [gameStarted, setGameStarted] = useState(false)
  const [playerCount, setPlayerCount] = useState(2)
  const [roundTime, setRoundTime] = useState(90)
  const [roundCount, setRoundCount] = useState(5)
  const [selectedCategory, setSelectedCategory] = useState('celebrities')
  const [playerName, setPlayerName] = useState('')

  const handlePlayerCountChange = (count: number) => {
    setPlayerCount(count)
  }

  const startGame = () => {
    if (!playerName.trim()) {
      alert('Veuillez entrer votre nom')
      return
    }
    setGameStarted(true)
  }

  const handleGameEnd = (results: any) => {
    setGameStarted(false)
  }

  if (gameStarted) {
    return (
      <GameRoom
        config={{
          playerCount,
          roundTime,
          roundCount,
          category: selectedCategory
        }}
        playerName={playerName}
        onBackToMenu={onBackToMenu}
        onGameEnd={handleGameEnd}
      />
    )
  }

  const selectedCategoryData = gameCategories.find(cat => cat.id === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={onBackToMenu}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-purple-800">Configuration du Jeu</h1>
            <p className="text-purple-600">Personnalisez votre partie</p>
          </div>
        </div>

        {/* Player Setup */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Joueurs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Votre nom</Label>
              <Input
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Entrez votre nom"
                className="w-full"
              />
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Nombre de joueurs</Label>
              <div className="flex gap-2">
                {[2, 3, 4, 5, 6].map(num => (
                  <Button
                    key={num}
                    variant={playerCount === num ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePlayerCountChange(num)}
                    className="flex-1"
                  >
                    {num}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Game Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Paramètres du Jeu
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Timer Setting */}
            <div>
              <Label className="text-sm font-medium mb-2 block">
                <Clock className="w-4 h-4 inline mr-2" />
                Durée par manche
              </Label>
              <div className="grid grid-cols-4 gap-2">
                {[60, 90, 120, 180].map(seconds => (
                  <Button
                    key={seconds}
                    variant={roundTime === seconds ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRoundTime(seconds)}
                    className="w-full"
                  >
                    {seconds}s
                  </Button>
                ))}
              </div>
            </div>

            {/* Rounds Setting */}
            <div>
              <Label className="text-sm font-medium mb-2 block">
                <Trophy className="w-4 h-4 inline mr-2" />
                Nombre de manches
              </Label>
              <div className="grid grid-cols-4 gap-2">
                {[3, 5, 7, 10].map(rounds => (
                  <Button
                    key={rounds}
                    variant={roundCount === rounds ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRoundCount(rounds)}
                    className="w-full"
                  >
                    {rounds}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              Catégorie
            </CardTitle>
            <CardDescription>
              Choisissez la catégorie pour cette partie
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {gameCategories.map(category => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="h-auto p-3 flex flex-col items-center gap-1"
                >
                  <span className="text-lg">{category.icon}</span>
                  <span className="text-xs">{category.name}</span>
                </Button>
              ))}
            </div>
            
            {selectedCategoryData && (
              <div className="mt-4 p-3 bg-purple-50 rounded-lg">
                <h4 className="font-medium text-purple-800 mb-2">
                  {selectedCategoryData.icon} {selectedCategoryData.name}
                </h4>
                <p className="text-sm text-purple-600">
                  {selectedCategoryData.words.length} mots disponibles
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {selectedCategoryData.words.slice(0, 3).map(word => (
                    <Badge key={word.id} variant="secondary" className="text-xs">
                      {word.text}
                    </Badge>
                  ))}
                  {selectedCategoryData.words.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{selectedCategoryData.words.length - 3} autres
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Game Summary */}
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <h3 className="font-semibold text-purple-800 mb-3">Résumé de la partie</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-purple-600">Joueurs:</span>
                <span className="ml-2 font-medium">{playerCount}</span>
              </div>
              <div>
                <span className="text-purple-600">Durée:</span>
                <span className="ml-2 font-medium">{roundTime}s/manche</span>
              </div>
              <div>
                <span className="text-purple-600">Manches:</span>
                <span className="ml-2 font-medium">{roundCount}</span>
              </div>
              <div>
                <span className="text-purple-600">Catégorie:</span>
                <span className="ml-2 font-medium">{selectedCategoryData?.name}</span>
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-purple-600 mb-2">
                Durée estimée: {Math.ceil((roundCount * roundTime * playerCount) / 60)} minutes
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Start Button */}
        <div className="flex justify-center">
          <Button 
            size="lg" 
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 text-lg"
            onClick={startGame}
          >
            <Play className="w-5 h-5 mr-2" />
            Créer la Partie
          </Button>
        </div>
      </div>
    </div>
  )
}