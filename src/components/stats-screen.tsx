'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trophy, TrendingUp, Clock, Target, Star, ArrowLeft } from 'lucide-react'
import { useStats } from '@/hooks/use-stats'
import { useEffect, useState } from 'react'
import { GameStats } from '@/lib/game-data'

interface StatsScreenProps {
    onBack: () => void
}

export function StatsScreen({ onBack }: StatsScreenProps) {
    const { loadStats, getTopPlayers, getRecentGames } = useStats()
    const [stats, setStats] = useState<GameStats | null>(null)

    useEffect(() => {
        const loadedStats = loadStats()
        setStats(loadedStats)
    }, [loadStats])

    if (!stats) {
        return <div className="p-8 text-center">Chargement...</div>
    }

    const topPlayers = getTopPlayers(5)
    const recentGames = getRecentGames(5)

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        if (mins > 0) {
            return `${mins}min ${secs}s`
        }
        return `${secs}s`
    }

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
            <div className="max-w-6xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <Button
                        variant="outline"
                        onClick={onBack}
                        className="gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Retour
                    </Button>
                    <h1 className="text-3xl font-bold text-purple-800">📊 Statistiques</h1>
                    <div className="w-24" /> {/* Spacer */}
                </div>

                {/* Stats Globales */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="p-6 text-center">
                            <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                            <p className="text-2xl font-bold text-purple-800">{stats.totalGamesPlayed}</p>
                            <p className="text-sm text-gray-600">Parties Jouées</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6 text-center">
                            <Clock className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                            <p className="text-2xl font-bold text-purple-800">
                                {Math.floor(stats.totalPlayTime / 60)}min
                            </p>
                            <p className="text-sm text-gray-600">Temps de Jeu</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6 text-center">
                            <Target className="w-8 h-8 mx-auto mb-2 text-green-600" />
                            <p className="text-2xl font-bold text-purple-800">
                                {Object.keys(stats.playerStats).length}
                            </p>
                            <p className="text-sm text-gray-600">Joueurs Uniques</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6 text-center">
                            <Star className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                            <p className="text-2xl font-bold text-purple-800">
                                {stats.gameHistory.length > 0
                                    ? Math.round(stats.totalPlayTime / stats.gameHistory.length) + 's'
                                    : '0s'}
                            </p>
                            <p className="text-sm text-gray-600">Durée Moyenne</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Top Joueurs */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Trophy className="w-5 h-5 text-yellow-600" />
                                🏆 Top Joueurs
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {topPlayers.length === 0 ? (
                                <p className="text-center text-gray-500 py-8">Aucune donnée encore</p>
                            ) : (
                                <div className="space-y-3">
                                    {topPlayers.map((player, index) => (
                                        <div
                                            key={player.name}
                                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${index === 0 ? 'bg-yellow-500' :
                                                        index === 1 ? 'bg-gray-400' :
                                                            index === 2 ? 'bg-orange-600' :
                                                                'bg-purple-400'
                                                    }`}>
                                                    {index + 1}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-800">{player.name}</p>
                                                    <p className="text-xs text-gray-500">
                                                        {player.totalGames} parties • Moy: {player.averageScore.toFixed(1)}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-purple-700">{player.totalWins} 🏆</p>
                                                <p className="text-xs text-gray-500">victoires</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Historique Récent */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-green-600" />
                                📅 Parties Récentes
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {recentGames.length === 0 ? (
                                <p className="text-center text-gray-500 py-8">Aucune partie jouée</p>
                            ) : (
                                <div className="space-y-3">
                                    {recentGames.map((game) => (
                                        <div
                                            key={game.id}
                                            className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <span className={`px-2 py-1 rounded text-xs font-semibold ${game.difficulty === 'facile' ? 'bg-green-100 text-green-800' :
                                                            game.difficulty === 'moyen' ? 'bg-orange-100 text-orange-800' :
                                                                'bg-red-100 text-red-800'
                                                        }`}>
                                                        {game.difficulty}
                                                    </span>
                                                    <span className="text-sm text-gray-600">{game.category}</span>
                                                </div>
                                                <span className="text-xs text-gray-500">{formatDate(game.date)}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-semibold text-sm text-gray-800">
                                                        🏆 {game.winner} ({game.winnerScore} pts)
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        {game.players.length} joueurs • {formatDuration(game.duration)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
