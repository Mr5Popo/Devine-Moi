'use client'

import { useState, useEffect } from 'react'
import { GameConfig } from '@/types/game'
import { useLocalGame } from '@/hooks/use-local-game'
import { LeaderView } from '@/components/leader-view'
import { PlayerView } from '@/components/player-view'
import { GuessSelectionModal } from '@/components/guess-selection-modal'
import { VictoryScreen } from '@/components/victory-screen'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface OfflineGameRoomProps {
    playerNames: string[]
    config: GameConfig
    onBackToMenu: () => void
}

export function OfflineGameRoom({ playerNames, config, onBackToMenu }: OfflineGameRoomProps) {
    const {
        room,
        timeRemaining,
        currentLeader,
        isPaused,
        startRound,
        handleGuessCorrect,
        handleNobodyGuessed,
        pauseGame,
        resumeGame,
        stopRound
    } = useLocalGame(playerNames, config)

    const [viewAs, setViewAs] = useState<'leader' | 'player'>('leader')

    // Auto-start first round
    useEffect(() => {
        if (room.gameState === 'waiting' && room.roundNumber === 1) {
            // Start first round immediately
            startRound()
        } else if (room.gameState === 'waiting' && room.roundNumber > 1) {
            // Wait 3 seconds before starting next rounds (time to read transition)
            const timer = setTimeout(() => {
                startRound()
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [room.gameState, room.roundNumber, startRound])

    // Handle round ended
    const handleRoundEnd = (playerId: string | null) => {
        if (playerId) {
            handleGuessCorrect(playerId)
        } else {
            handleNobodyGuessed()
        }
        // The useEffect above will auto-start the next round
    }

    const handlePlayAgain = () => {
        // Reset and restart game
        window.location.reload()
    }

    // Victory screen
    if (room.gameState === 'finished') {
        return (
            <VictoryScreen
                players={room.players}
                onPlayAgain={handlePlayAgain}
                onBackToMenu={onBackToMenu}
            />
        )
    }

    // Waiting for next round
    if (room.gameState === 'waiting') {
        const isFirstRound = room.roundNumber === 1

        return (
            <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
                <Card className="max-w-md w-full shadow-xl">
                    <CardContent className="p-8 text-center space-y-6">
                        {isFirstRound ? (
                            <>
                                <h2 className="text-3xl font-bold text-purple-800">🎮 C'est parti !</h2>
                                <p className="text-lg text-gray-700">
                                    👑 <span className="font-bold text-purple-600">{currentLeader?.name}</span> est le premier leader
                                </p>
                                <div className="bg-blue-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600">
                                        📱 {currentLeader?.name}, garde le téléphone !
                                    </p>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Tu vas voir le mot secret que les autres doivent deviner.
                                    </p>
                                </div>
                            </>
                        ) : (
                            <>
                                <h2 className="text-2xl font-bold text-purple-800">Round {room.roundNumber}</h2>
                                <div className="space-y-3">
                                    <p className="text-lg text-gray-700">
                                        🔄 <span className="font-bold text-purple-600">{currentLeader?.name}</span> est le nouveau leader !
                                    </p>
                                    <div className="bg-yellow-50 border-2 border-yellow-300 p-4 rounded-lg">
                                        <p className="font-semibold text-yellow-800">
                                            📱 Passe le téléphone à {currentLeader?.name}
                                        </p>
                                    </div>
                                </div>
                            </>
                        )}
                        <div className="animate-pulse text-6xl">⏳</div>
                        <p className="text-sm text-gray-500">
                            Le round démarre dans 3 secondes...
                        </p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    // Playing - Show appropriate view
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
            {/* View Toggle for offline mode */}
            <div className="fixed top-4 right-4 z-10 flex gap-2">
                <Button
                    variant={viewAs === 'leader' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewAs('leader')}
                >
                    👑 Vue Leader
                </Button>
                <Button
                    variant={viewAs === 'player' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewAs('player')}
                >
                    👥 Vue Joueur
                </Button>
            </div>

            {/* Round info */}
            <div className="text-center pt-4 pb-2">
                <p className="text-lg font-semibold text-purple-800">
                    Manche {room.roundNumber} / {config.roundCount}
                </p>
            </div>

            {/* Main view */}
            {viewAs === 'leader' && room.currentWord ? (
                <LeaderView
                    currentWord={room.currentWord}
                    timeRemaining={timeRemaining}
                    players={room.players}
                    isPaused={isPaused}
                    onPause={pauseGame}
                    onResume={resumeGame}
                    onStopRound={stopRound}
                />
            ) : (
                <PlayerView
                    leaderName={currentLeader?.name || ''}
                    timeRemaining={timeRemaining}
                    players={room.players}
                />
            )}

            {/* Guess Selection Modal (when time is up) */}
            <GuessSelectionModal
                open={room.gameState === 'roundEnded'}
                players={room.players}
                onSelect={(playerId) => handleRoundEnd(playerId)}
                onNobody={() => handleRoundEnd(null)}
            />
        </div>
    )
}
