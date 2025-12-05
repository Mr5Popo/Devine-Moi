'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription } from '@/components/ui/card'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import Confetti from 'react-confetti'
import { useWindowSize } from '@/hooks/use-window-size'
import { Trophy, Sparkles } from 'lucide-react'

interface CelebrationModalProps {
    open: boolean
    playerName: string
    onClose: () => void
}

export function CelebrationModal({ open, playerName, onClose }: CelebrationModalProps) {
    const { width, height } = useWindowSize()

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-md bg-gradient-to-br from-yellow-50 to-orange-50 border-4 border-yellow-400">
                {open && (
                    <Confetti
                        width={width}
                        height={height}
                        numberOfPieces={100}
                        recycle={false}
                        gravity={0.3}
                    />
                )}

                <div className="text-center py-8 space-y-6">
                    <div className="flex justify-center">
                        <div className="relative">
                            <Trophy className="w-24 h-24 text-yellow-500 animate-bounce" />
                            <Sparkles className="w-8 h-8 text-yellow-400 absolute -top-2 -right-2 animate-spin" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-4xl font-bold text-yellow-800">Bravo !</h2>
                        <p className="text-2xl font-semibold text-gray-700">
                            {playerName} a deviné !
                        </p>
                        <p className="text-lg text-gray-600">
                            +1 point 🎉
                        </p>
                    </div>

                    <Button
                        onClick={onClose}
                        size="lg"
                        className="bg-yellow-500 hover:bg-yellow-600 text-white"
                    >
                        Continuer
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
