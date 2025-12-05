'use client'

import { useCallback } from 'react'

/**
 * Hook pour gérer les effets sonores du jeu
 * Utilise Web Audio API pour générer des sons sans fichiers externes
 */
export function useSounds() {
    // Fonction helper pour créer un contexte audio
    const createAudioContext = useCallback(() => {
        if (typeof window === 'undefined') return null
        return new (window.AudioContext || (window as any).webkitAudioContext)()
    }, [])

    /**
     * Son de fin de timer - Beep d'alerte
     */
    const playTimerEnd = useCallback(() => {
        const context = createAudioContext()
        if (!context) return

        const oscillator = context.createOscillator()
        const gainNode = context.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(context.destination)

        // Son d'alarme: 800Hz
        oscillator.frequency.value = 800
        oscillator.type = 'sine'

        // Envelope pour fade out
        gainNode.gain.setValueAtTime(0.3, context.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5)

        oscillator.start(context.currentTime)
        oscillator.stop(context.currentTime + 0.5)
    }, [createAudioContext])

    /**
     * Son de bonne réponse - Notes ascendantes joyeuses
     */
    const playCorrectGuess = useCallback(() => {
        const context = createAudioContext()
        if (!context) return

        const notes = [523.25, 659.25, 783.99] // Do, Mi, Sol (accord majeur)

        notes.forEach((freq, i) => {
            const oscillator = context.createOscillator()
            const gainNode = context.createGain()

            oscillator.connect(gainNode)
            gainNode.connect(context.destination)

            oscillator.frequency.value = freq
            oscillator.type = 'sine'

            const startTime = context.currentTime + (i * 0.1)
            gainNode.gain.setValueAtTime(0.2, startTime)
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3)

            oscillator.start(startTime)
            oscillator.stop(startTime + 0.3)
        })
    }, [createAudioContext])

    /**
     * Son de victoire - Fanfare courte
     */
    const playVictory = useCallback(() => {
        const context = createAudioContext()
        if (!context) return

        // Mélodie victorieuse: Do-Mi-Sol-Do
        const melody = [
            { freq: 523.25, time: 0 },     // Do
            { freq: 659.25, time: 0.15 },  // Mi
            { freq: 783.99, time: 0.3 },   // Sol
            { freq: 1046.50, time: 0.45 }, // Do aigu
        ]

        melody.forEach(({ freq, time }) => {
            const oscillator = context.createOscillator()
            const gainNode = context.createGain()

            oscillator.connect(gainNode)
            gainNode.connect(context.destination)

            oscillator.frequency.value = freq
            oscillator.type = 'triangle'

            const startTime = context.currentTime + time
            gainNode.gain.setValueAtTime(0.25, startTime)
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2)

            oscillator.start(startTime)
            oscillator.stop(startTime + 0.2)
        })
    }, [createAudioContext])

    /**
     * Son de début de round - Ding court
     */
    const playRoundStart = useCallback(() => {
        const context = createAudioContext()
        if (!context) return

        const oscillator = context.createOscillator()
        const gainNode = context.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(context.destination)

        // Note claire: 1000Hz
        oscillator.frequency.value = 1000
        oscillator.type = 'sine'

        gainNode.gain.setValueAtTime(0.2, context.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.2)

        oscillator.start(context.currentTime)
        oscillator.stop(context.currentTime + 0.2)
    }, [createAudioContext])

    /**
     * Son de clic - Click subtil
     */
    const playClick = useCallback(() => {
        const context = createAudioContext()
        if (!context) return

        const oscillator = context.createOscillator()
        const gainNode = context.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(context.destination)

        oscillator.frequency.value = 600
        oscillator.type = 'sine'

        gainNode.gain.setValueAtTime(0.1, context.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.05)

        oscillator.start(context.currentTime)
        oscillator.stop(context.currentTime + 0.05)
    }, [createAudioContext])

    /**
     * Son de pause - Note descendante
     */
    const playPause = useCallback(() => {
        const context = createAudioContext()
        if (!context) return

        const oscillator = context.createOscillator()
        const gainNode = context.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(context.destination)

        oscillator.frequency.setValueAtTime(800, context.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(400, context.currentTime + 0.2)
        oscillator.type = 'sine'

        gainNode.gain.setValueAtTime(0.15, context.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.2)

        oscillator.start(context.currentTime)
        oscillator.stop(context.currentTime + 0.2)
    }, [createAudioContext])

    /**
     * Son de reprise - Note ascendante
     */
    const playResume = useCallback(() => {
        const context = createAudioContext()
        if (!context) return

        const oscillator = context.createOscillator()
        const gainNode = context.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(context.destination)

        oscillator.frequency.setValueAtTime(400, context.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(800, context.currentTime + 0.2)
        oscillator.type = 'sine'

        gainNode.gain.setValueAtTime(0.15, context.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.2)

        oscillator.start(context.currentTime)
        oscillator.stop(context.currentTime + 0.2)
    }, [createAudioContext])

    return {
        playTimerEnd,
        playCorrectGuess,
        playVictory,
        playRoundStart,
        playClick,
        playPause,
        playResume,
    }
}
