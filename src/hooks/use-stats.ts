'use client'

import { useCallback } from 'react'
import { GameStats, PlayerStats, GameHistory } from '@/lib/game-data'

const STORAGE_KEY = 'devine-moi-stats'

/**
 * Hook pour gérer les statistiques du jeu
 * Utilise LocalStorage pour la persistence
 */
export function useStats() {
    /**
     * Charger les stats depuis LocalStorage
     */
    const loadStats = useCallback((): GameStats => {
        if (typeof window === 'undefined') {
            return getDefaultStats()
        }

        try {
            const saved = localStorage.getItem(STORAGE_KEY)
            if (!saved) {
                return getDefaultStats()
            }

            const parsed = JSON.parse(saved)

            // Convertir les dates string en Date objects
            if (parsed.gameHistory) {
                parsed.gameHistory = parsed.gameHistory.map((game: any) => ({
                    ...game,
                    date: new Date(game.date)
                }))
            }

            if (parsed.playerStats) {
                Object.keys(parsed.playerStats).forEach(playerName => {
                    if (parsed.playerStats[playerName].lastPlayed) {
                        parsed.playerStats[playerName].lastPlayed = new Date(parsed.playerStats[playerName].lastPlayed)
                    }
                })
            }

            return parsed
        } catch (error) {
            console.error('Error loading stats:', error)
            return getDefaultStats()
        }
    }, [])

    /**
     * Sauvegarder les stats dans LocalStorage
     */
    const saveStats = useCallback((stats: GameStats) => {
        if (typeof window === 'undefined') return

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
        } catch (error) {
            console.error('Error saving stats:', error)
        }
    }, [])

    /**
     * Enregistrer une nouvelle partie
     */
    const recordGame = useCallback((
        players: Array<{ name: string; score: number; isLeader: boolean }>,
        category: string,
        difficulty: 'facile' | 'moyen' | 'difficile',
        durationSeconds: number,
        totalRounds: number
    ) => {
        const stats = loadStats()

        // Trouver le gagnant
        const sortedPlayers = [...players].sort((a, b) => b.score - a.score)
        const winner = sortedPlayers[0]

        // Créer l'entrée historique
        const gameHistory: GameHistory = {
            id: `game-${Date.now()}`,
            date: new Date(),
            players: players.map(p => p.name),
            winner: winner.name,
            winnerScore: winner.score,
            category,
            difficulty,
            duration: durationSeconds,
            totalRounds
        }

        // Mettre à jour stats globales
        stats.totalGamesPlayed++
        stats.totalPlayTime += durationSeconds
        stats.gameHistory.unshift(gameHistory)

        // Garder seulement les 50 dernières parties
        if (stats.gameHistory.length > 50) {
            stats.gameHistory = stats.gameHistory.slice(0, 50)
        }

        // Mettre à jour stats par joueur
        players.forEach(player => {
            if (!stats.playerStats[player.name]) {
                stats.playerStats[player.name] = {
                    totalGames: 0,
                    totalWins: 0,
                    totalGuesses: player.score,
                    totalAsLeader: 0,
                    averageScore: 0,
                    bestScore: 0,
                    favoriteCategory: category,
                    lastPlayed: new Date()
                }
            }

            const playerStats = stats.playerStats[player.name]

            playerStats.totalGames++
            if (player.name === winner.name) {
                playerStats.totalWins++
            }
            playerStats.totalGuesses += player.score
            playerStats.lastPlayed = new Date()

            // Calculer moyenne
            playerStats.averageScore = playerStats.totalGuesses / playerStats.totalGames

            // Meilleur score
            if (player.score > playerStats.bestScore) {
                playerStats.bestScore = player.score
            }

            // Catégorie favorite (simple: dernière jouée)
            playerStats.favoriteCategory = category
        })

        saveStats(stats)
        return stats
    }, [loadStats, saveStats])

    /**
     * Récupérer les stats d'un joueur
     */
    const getPlayerStats = useCallback((playerName: string): PlayerStats | null => {
        const stats = loadStats()
        return stats.playerStats[playerName] || null
    }, [loadStats])

    /**
     * Récupérer le top joueurs
     */
    const getTopPlayers = useCallback((limit: number = 10) => {
        const stats = loadStats()

        return Object.entries(stats.playerStats)
            .map(([name, playerStats]) => ({
                name,
                ...playerStats
            }))
            .sort((a, b) => b.totalWins - a.totalWins)
            .slice(0, limit)
    }, [loadStats])

    /**
     * Récupérer l'historique récent
     */
    const getRecentGames = useCallback((limit: number = 10) => {
        const stats = loadStats()
        return stats.gameHistory.slice(0, limit)
    }, [loadStats])

    /**
     * Réinitialiser toutes les stats
     */
    const resetStats = useCallback(() => {
        const defaultStats = getDefaultStats()
        saveStats(defaultStats)
        return defaultStats
    }, [saveStats])

    return {
        loadStats,
        saveStats,
        recordGame,
        getPlayerStats,
        getTopPlayers,
        getRecentGames,
        resetStats
    }
}

/**
 * Stats par défaut
 */
function getDefaultStats(): GameStats {
    return {
        playerStats: {},
        gameHistory: [],
        totalGamesPlayed: 0,
        totalPlayTime: 0
    }
}
