'use client'

import { useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trophy, Medal, Star, Sparkles } from 'lucide-react'
import { Player } from '@/types/game'
import Confetti from 'react-confetti'
import { useWindowSize } from '@/hooks/use-window-size'
import { useSounds } from '@/hooks/use-sounds'

interface VictoryScreenProps {
    players: Player[]
    onPlayAgain: () => void
    onBackToMenu: () => void
}

export function VictoryScreen({ players, onPlayAgain, onBackToMenu }: VictoryScreenProps) {
    const { width, height } = useWindowSize()
    const sortedPlayers = [...players].sort((a, b) => b.score - a.score)
    const winner = sortedPlayers[0]

    const getPodiumPosition = (index: number) => {
        if (index === 0) return 'h-48 bg-gradient-to-b from-yellow-400 to-yellow-600'
        if (index === 1) return 'h-36 bg-gradient-to-b from-gray-300 to-gray-500'
        if (index === 2) return 'h-24 bg-gradient-to-b from-orange-400 to-orange-600'
        return 'h-16 bg-gray-200'
    }

    const getMedalIcon = (index: number) => {
        if (index === 0) return <Trophy className="w-12 h-12 text-yellow-400" />
        if (index === 1) return <Medal className="w-10 h-10 text-gray-400" />
        if (index === 2) return <Medal className="w-8 h-8 text-orange-400" />
        return <Star className="w-6 h-6 text-gray-400" />
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 relative overflow-hidden">
            <Confetti
                width={width}
                height={height}
                numberOfPieces={200}
                recycle={false}
            />

            {/* Titre Victoire */}
            <div className="text-center mb-8 animate-in zoom-in-50 duration-500">
                <div className="flex items-center justify-center gap-3 mb-2">
                    <Sparkles className="w-12 h-12 text-yellow-500 animate-pulse" />
                    <h1 className="text-6xl font-bold text-purple-800">FIN DE LA PARTIE</h1>
                    <Sparkles className="w-12 h-12 text-yellow-500 animate-pulse" />
                </div>
                <p className="text-2xl text-gray-700 mt-4">
                    🎉 Bravo à {winner.name} ! 🎉
                </p>
            </div>

            {/* Podium */}
            <div className="w-full max-w-4xl mb-8">
                <div className="flex items-end justify-center gap-4 h-64">
                    {/* 2ème place */}
                    {sortedPlayers[1] && (
                        <div className="flex-1 flex flex-col items-center">
                            <div className="mb-4 text-center">
                                {getMedalIcon(1)}
                                <p className="font-bold text-lg mt-2">{sortedPlayers[1].name}</p>
                                <p className="text-3xl font-bold text-gray-600">{sortedPlayers[1].score}</p>
                            </div>
                            <div className={`w-full ${getPodiumPosition(1)} rounded-t-lg shadow-xl flex items-center justify-center`}>
                                <span className="text-white text-4xl font-bold">2</span>
                            </div>
                        </div>
                    )}

                    {/* 1ère place */}
                    <div className="flex-1 flex flex-col items-center">
                        <div className="mb-4 text-center">
                            {getMedalIcon(0)}
                            <p className="font-bold text-xl mt-2">{sortedPlayers[0].name}</p>
                            <p className="text-4xl font-bold text-yellow-600">{sortedPlayers[0].score}</p>
                        </div>
                        <div className={`w-full ${getPodiumPosition(0)} rounded-t-lg shadow-2xl flex items-center justify-center`}>
                            <span className="text-white text-5xl font-bold">1</span>
                        </div>
                    </div>

                    {/* 3ème place */}
                    {sortedPlayers[2] && (
                        <div className="flex-1 flex flex-col items-center">
                            <div className="mb-4 text-center">
                                {getMedalIcon(2)}
                                <p className="font-bold text-lg mt-2">{sortedPlayers[2].name}</p>
                                <p className="text-2xl font-bold text-orange-600">{sortedPlayers[2].score}</p>
                            </div>
                            <div className={`w-full ${getPodiumPosition(2)} rounded-t-lg shadow-xl flex items-center justify-center`}>
                                <span className="text-white text-3xl font-bold">3</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Classement complet */}
            <Card className="w-full max-w-2xl mb-8 shadow-xl">
                <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 text-center">📊 Classement Complet</h3>
                    <div className="space-y-2">
                        {sortedPlayers.map((player, index) => (
                            <div
                                key={player.id}
                                className={`flex items-center justify-between p-4 rounded-lg transition-all hover:scale-105 ${index === 0 ? 'bg-yellow-100 border-2 border-yellow-400' :
                                    index === 1 ? 'bg-gray-100 border-2 border-gray-400' :
                                        index === 2 ? 'bg-orange-100 border-2 border-orange-400' :
                                            'bg-white border border-gray-200'
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl font-bold text-gray-600">#{index + 1}</span>
                                    {getMedalIcon(index)}
                                    <span className="text-lg font-semibold">{player.name}</span>
                                </div>
                                <span className="text-3xl font-bold text-purple-600">{player.score}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Boutons */}
            <div className="flex gap-4">
                <Button
                    onClick={onPlayAgain}
                    size="lg"
                    className="text-lg px-8 shadow-lg hover:scale-105 transition-transform"
                >
                    🔄 Rejouer
                </Button>
                <Button
                    onClick={onBackToMenu}
                    size="lg"
                    variant="outline"
                    className="text-lg px-8 shadow-lg hover:scale-105 transition-transform"
                >
                    🏠 Menu Principal
                </Button>
            </div>
        </div>
    )
}
