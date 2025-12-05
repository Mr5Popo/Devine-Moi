'use client'

import { useEffect, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import type { GameRoom, Player, Question } from '@/types/game'

export function useSocket() {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [connected, setConnected] = useState(false)
  const [room, setRoom] = useState<GameRoom | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const newSocket = io('http://localhost:3003', {
      transports: ['websocket', 'polling']
    })

    newSocket.on('connect', () => {
      console.log('Connected to WebSocket server')
      setConnected(true)
      setSocket(newSocket)
    })

    newSocket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server')
      setConnected(false)
      setSocket(null)
    })

    newSocket.on('error', (data) => {
      setError(data.message)
    })

    return () => {
      newSocket.close()
    }
  }, [])

  const createRoom = (playerName: string, config: any) => {
    if (!socket) return
    socket.emit('create-room', { playerName, config })
  }

  const joinRoom = (roomId: string, playerName: string) => {
    if (!socket) return
    socket.emit('join-room', { roomId, playerName })
  }

  const startGame = (roomId: string) => {
    if (!socket) return
    socket.emit('start-game', { roomId })
  }

  const askQuestion = (roomId: string, question: string) => {
    if (!socket) return
    socket.emit('ask-question', { roomId, question })
  }

  const makeGuess = (roomId: string, guess: string) => {
    if (!socket) return
    socket.emit('make-guess', { roomId, guess })
  }

  const timeUp = (roomId: string) => {
    if (!socket) return
    socket.emit('time-up', { roomId })
  }

  const answerQuestion = (roomId: string, questionId: string, answer: 'yes' | 'no') => {
    if (!socket) return
    socket.emit('answer-question', { roomId, questionId, answer })
  }

  return {
    socket,
    connected,
    room,
    error,
    createRoom,
    joinRoom,
    startGame,
    askQuestion,
    answerQuestion,
    makeGuess,
    timeUp,
    setRoom
  }
}