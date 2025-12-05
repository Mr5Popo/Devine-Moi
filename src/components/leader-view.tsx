'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Eye, EyeOff, Trophy, Image as ImageIcon } from 'lucide-react'
import { Player } from '@/types/game'
import { GameWord } from '@/lib/game-data'
import { useSounds } from '@/hooks/use-sounds'

interface LeaderViewProps {
    currentWord: GameWord  // Changed to GameWord object
    timeRemaining: number
    players: Player[]
    isPaused: boolean
    onPause: () => void
    onResume: () => void
    onStopRound: () => void
}

export function LeaderView({
    currentWord,
    timeRemaining,
    players,
    isPaused,
    onPause,
    onResume,
    onStopRound
}: LeaderViewProps) {
    const [showWord, setShowWord] = useState(false)
    const [imageError, setImageError] = useState(false)
    const { playPause, playResume, playClick } = useSounds()

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    return (
        <div className="flex flex-col items-center gap-8 p-4">
            {/* Badge Leader */}
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full shadow-lg">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    👑 TU ES LE LEADER
                </h3>
            </div>

            {/* Mot Secret */}
            <Card className="w-full max-w-md shadow-xl">
                <CardContent className="p-8 text-center space-y-4">
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setShowWord(!showWord)}
                        className="w-full"
                    >
                        {showWord ? (
                            <>
                                <EyeOff className="w-5 h-5 mr-2" />
                                Cacher le mot
                            </>
                        ) : (
                            <>
                                <Eye className="w-5 h-5 mr-2" />
                                Voir le mot secret
                            </>
                        )}
                    </Button>

                    {showWord && (
                        <div className="mt-4 space-y-4">
                            {/* Image */}
                            {currentWord.imageUrl && !imageError && (
                                <div className="relative w-full h-48 rounded-lg overflow-hidden bg-gray-100">
                                    <img
                                        src={currentWord.imageUrl}
                                        alt="Indice visuel"
                                        className="w-full h-full object-cover"
                                        onError={() => setImageError(true)}
                                    />
                                </div>
                            )}

                            {/* Fallback si pas d'image ou erreur */}
                            {(!currentWord.imageUrl || imageError) && (
                                <div className="w-full h-48 rounded-lg bg-gray-100 flex items-center justify-center">
                                    <ImageIcon className="w-16 h-16 text-gray-400" />
                                </div>
                            )}

                            {/* Mot */}
                            <div className="p-6 bg-purple-100 rounded-lg animate-in fade-in-50 duration-300">
                                <p className="text-sm text-gray-600 mb-2">Le mot à faire deviner :</p>
                                <h2 className="text-5xl font-bold text-purple-800 break-words">
                                    {currentWord.text}
                                </h2>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Timer */}
            <div className="space-y-4">
                <div className={`text-8xl font-bold text-center transition-colors ${timeRemaining <= 10 ? 'text-red-600 animate-pulse' : 'text-gray-800'
                    }`}>
                    ⏱️ {formatTime(timeRemaining)}
                </div>

                {isPaused && (
                    <div className="text-center text-2xl font-bold text-orange-600 animate-pulse">
                        ⏸️ PAUSE
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 justify-center">
                    {!isPaused ? (
                        <>
                            <Button
                                onClick={onStopRound}
                                size="lg"
                                className="bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg"
                            >
                                ✅ Mot deviné !
                            </Button>
                            <Button
                                onClick={onPause}
                                size="lg"
                                variant="outline"
                                className="font-bold shadow-lg"
                            >
                                ⏸️ Pause
                            </Button>
                        </>
                    ) : (
                        <Button
                            onClick={() => {
                                onResume()
                                playResume()
                            }}
                            size="lg"
                            className="bg-orange-600 hover:bg-orange-700 text-white font-bold shadow-lg"
                        >
                            ▶️ Reprendre
                        </Button>
                    )}
                </div>
            </div>

            {/* Instructions */}
            <Card className="w-full max-w-md bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                    <p className="text-center text-gray-700">
                        <span className="font-semibold">📢 Les joueurs posent des questions à voix haute</span>
                        <br />
                        <span className="text-sm">Réponds "Oui" ou "Non" à voix haute !</span>
                    </p>
                </CardContent>
            </Card>

            {/* Scores */}
            <Card className="w-full max-w-md">
                <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-yellow-500" />
                        Scores
                    </h4>
                    <div className="space-y-2">
                        {players
                            .sort((a, b) => b.score - a.score)
                            .map(player => (
                                <div
                                    key={player.id}
                                    className={`flex justify-between items-center p-3 rounded-lg ${player.isLeader ? 'bg-yellow-100 border-2 border-yellow-400' : 'bg-gray-100'
                                        }`}
                                >
                                    <span className="font-medium">
                                        {player.isLeader && '👑 '}
                                        {player.name}
                                    </span>
                                    <span className="text-2xl font-bold text-purple-600">
                                        {player.score}
                                    </span>
                                </div>
                            ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
