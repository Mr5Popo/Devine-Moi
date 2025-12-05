'use client'

import { useState, useEffect, useCallback } from 'react'
import { Player, GameConfig } from '@/types/game'
import { getRandomWord, GameWord } from '@/lib/game-data'

interface LocalGameRoom {
    players: Player[]
    currentLeaderId: string | null
    currentWord: GameWord | null  // Changed to GameWord object
    roundNumber: number
    config: GameConfig
    gameState: 'waiting' | 'playing' | 'roundEnded' | 'finished'
}

export function useLocalGame(
    playerNames: string[],
    config: GameConfig
) {
    const [room, setRoom] = useState<LocalGameRoom>(() => {
        // Initialize players
        const players: Player[] = playerNames.map((name, index) => ({
            id: `player-${index}`,
            name,
            score: 0,
            isLeader: index === 0,
            socketId: ''
        }))

        return {
            players,
            currentLeaderId: players[0].id,
            currentWord: null,
            roundNumber: 1,
            config,
            gameState: 'waiting'
        }
    })

    const [timeRemaining, setTimeRemaining] = useState(config.roundTime)
    const [timerActive, setTimerActive] = useState(false)
    const [isPaused, setIsPaused] = useState(false)

    // Timer effect
    useEffect(() => {
        if (!timerActive || timeRemaining <= 0 || isPaused) return

        const interval = setInterval(() => {
            setTimeRemaining(prev => {
                if (prev <= 1) {
                    setTimerActive(false)
                    setRoom(prev => ({ ...prev, gameState: 'roundEnded' }))

                    // Play sound and vibrate
                    playTimerEndSound()
                    vibrateDevice()

                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(interval)
    }, [timerActive, timeRemaining, isPaused])

    const playTimerEndSound = () => {
        if (typeof window !== 'undefined') {
            const audio = new Audio('/timer-end.mp3') // Vous devrez ajouter ce fichier
            audio.play().catch(() => {
                // Fallback: utiliser le beep du système
                const context = new AudioContext()
                const oscillator = context.createOscillator()
                const gainNode = context.createGain()

                oscillator.connect(gainNode)
                gainNode.connect(context.destination)

                oscillator.frequency.value = 800
                oscillator.type = 'sine'

                gainNode.gain.setValueAtTime(0.3, context.currentTime)
                gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5)

                oscillator.start(context.currentTime)
                oscillator.stop(context.currentTime + 0.5)
            })
        }
    }

    const vibrateDevice = () => {
        if ('vibrate' in navigator) {
            navigator.vibrate([200, 100, 200, 100, 200])
        }
    }

    const startRound = useCallback(() => {
        const word = getRandomWord(room.config.category)
        setRoom(prev => ({
            ...prev,
            currentWord: word,  // Store full GameWord object
            gameState: 'playing'
        }))
        setTimeRemaining(config.roundTime)
        setTimerActive(true)
    }, [room.config.category, config.roundTime])

    const handleGuessCorrect = useCallback((playerId: string) => {
        setRoom(prev => {
            const updatedPlayers = prev.players.map(p =>
                p.id === playerId
                    ? { ...p, score: p.score + 1 }
                    : p
            )

            // Check if game is finished
            if (prev.roundNumber >= prev.config.roundCount) {
                return {
                    ...prev,
                    players: updatedPlayers,
                    gameState: 'finished'
                }
            }

            // Rotate leader
            const currentIndex = updatedPlayers.findIndex(p => p.id === prev.currentLeaderId)
            const nextIndex = (currentIndex + 1) % updatedPlayers.length
            const nextLeader = updatedPlayers[nextIndex]

            const newPlayers = updatedPlayers.map((p, i) => ({
                ...p,
                isLeader: i === nextIndex
            }))

            return {
                ...prev,
                players: newPlayers,
                currentLeaderId: nextLeader.id,
                roundNumber: prev.roundNumber + 1,
                gameState: 'waiting'
            }
        })

        setTimerActive(false)
    }, [])

    const handleNobodyGuessed = useCallback(() => {
        setRoom(prev => {
            // Check if game is finished
            if (prev.roundNumber >= prev.config.roundCount) {
                return {
                    ...prev,
                    gameState: 'finished'
                }
            }

            // Rotate leader
            const currentIndex = prev.players.findIndex(p => p.id === prev.currentLeaderId)
            const nextIndex = (currentIndex + 1) % prev.players.length
            const nextLeader = prev.players[nextIndex]

            const newPlayers = prev.players.map((p, i) => ({
                ...p,
                isLeader: i === nextIndex
            }))

            return {
                ...prev,
                players: newPlayers,
                currentLeaderId: nextLeader.id,
                roundNumber: prev.roundNumber + 1,
                gameState: 'waiting'
            }
        })

        setTimerActive(false)
    }, [])

    const currentLeader = room.players.find(p => p.id === room.currentLeaderId)
    const isLeader = (playerId: string) => playerId === room.currentLeaderId

    // Pause/Resume functions
    const pauseGame = useCallback(() => {
        setIsPaused(true)
    }, [])

    const resumeGame = useCallback(() => {
        setIsPaused(false)
    }, [])

    // Stop round manually when someone guesses
    const stopRound = useCallback(() => {
        setTimerActive(false)
        setRoom(prev => ({ ...prev, gameState: 'roundEnded' }))
        playTimerEndSound()
        vibrateDevice()
    }, [])

    return {
        room,
        timeRemaining,
        currentLeader,
        isLeader,
        isPaused,
        startRound,
        handleGuessCorrect,
        handleNobodyGuessed,
        pauseGame,
        resumeGame,
        stopRound
    }
}
