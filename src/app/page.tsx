'use client'

import { useState } from 'react'
import { ModeSelection, GameMode } from '@/components/mode-selection'
import { OfflineSetup } from '@/components/offline-setup'
import { OfflineGameRoom } from '@/components/offline-game-room'
import { StatsScreen } from '@/components/stats-screen'
import { GameConfig } from '@/types/game'

export default function Home() {
  const [gameMode, setGameMode] = useState<GameMode | null>(null)
  const [gameStarted, setGameStarted] = useState(false)
  const [playerNames, setPlayerNames] = useState<string[]>([])
  const [gameConfig, setGameConfig] = useState<GameConfig | null>(null)
  const [showStats, setShowStats] = useState(false)

  const handleModeSelect = (mode: GameMode) => {
    setGameMode(mode)
  }

  const handleStartGame = (names: string[], config: GameConfig) => {
    setPlayerNames(names)
    setGameConfig(config)
    setGameStarted(true)
  }

  const handleBackToMenu = () => {
    setGameMode(null)
    setGameStarted(false)
    setPlayerNames([])
    setGameConfig(null)
    setShowStats(false)
  }

  // Stats screen
  if (showStats) {
    return <StatsScreen onBack={() => setShowStats(false)} />
  }

  // Mode selection screen
  if (!gameMode) {
    return <ModeSelection onModeSelect={handleModeSelect} onViewStats={() => setShowStats(true)} />
  }

  // Local mode
  if (gameMode === 'local') {
    // Setup screen
    if (!gameStarted || !gameConfig) {
      return (
        <OfflineSetup
          onStart={handleStartGame}
          onBack={handleBackToMenu}
        />
      )
    }

    // Game room
    return (
      <OfflineGameRoom
        playerNames={playerNames}
        config={gameConfig}
        onBackToMenu={handleBackToMenu}
      />
    )
  }

  // Online mode (coming soon)
  if (gameMode === 'online') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-purple-800 mb-4">🌐 Mode En Ligne</h2>
          <p className="text-lg text-gray-600 mb-6">Bientôt disponible !</p>
          <button
            onClick={handleBackToMenu}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Retour au menu
          </button>
        </div>
      </div>
    )
  }

  return null
}