'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Trophy } from 'lucide-react'
import { Player } from '@/types/game'

interface PlayerViewProps {
    leaderName: string
    timeRemaining: number
    players: Player[]
}

export function PlayerView({ leaderName, timeRemaining, players }: PlayerViewProps) {
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    return (
        <div className="flex flex-col items-center gap-8 p-4">
            {/* Message Principal */}
            <Card className="w-full max-w-md shadow-xl bg-gradient-to-br from-purple-50 to-pink-50">
                <CardContent className="p-8 text-center space-y-4">
                    <div className="text-6xl mb-4">🤔</div>
                    <h3 className="text-3xl font-bold text-purple-800">
                        Écoute et devine !
                    </h3>
                    <div className="space-y-2 text-gray-700">
                        <p className="text-lg">
                            <span className="font-semibold">Leader :</span> {leaderName}
                        </p>
                        <p className="text-sm text-gray-600 mt-4">
                            📢 Pose tes questions à voix haute !
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Timer */}
            <div className={`text-8xl font-bold transition-colors ${timeRemaining <= 10 ? 'text-red-600 animate-pulse' : 'text-gray-800'
                }`}>
                ⏱️ {formatTime(timeRemaining)}
            </div>

            {/* Instructions */}
            <Card className="w-full max-w-md bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                    <div className="text-center space-y-2">
                        <p className="font-semibold text-gray-800">
                            💡 Comment jouer ?
                        </p>
                        <ul className="text-sm text-gray-700 space-y-1 text-left">
                            <li>✓ Pose des questions fermées (Oui/Non)</li>
                            <li>✓ Écoute les réponses du leader</li>
                            <li>✓ Devine le mot à voix haute !</li>
                        </ul>
                    </div>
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
