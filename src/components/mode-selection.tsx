'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Home, Globe, BarChart3 } from 'lucide-react'

export type GameMode = 'local' | 'online'

interface ModeSelectionProps {
    onModeSelect: (mode: GameMode) => void
    onViewStats?: () => void
}

export function ModeSelection({ onModeSelect, onViewStats }: ModeSelectionProps) {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
            <div className="w-full max-w-4xl">
                <div className="text-center mb-8">
                    <h1 className="text-5xl font-bold text-purple-800 mb-2">Devine-Moi ! 🎭</h1>
                    <p className="text-gray-600">Choisis ton mode de jeu</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Mode Local */}
                    <Card
                        className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-purple-500"
                        onClick={() => onModeSelect('local')}
                    >
                        <CardHeader className="text-center">
                            <div className="mx-auto mb-4 w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                                <Home className="w-10 h-10 text-purple-600" />
                            </div>
                            <CardTitle className="text-2xl">🏠 Partie Locale</CardTitle>
                            <CardDescription className="text-base mt-2">
                                Un seul appareil, tout le monde joue ensemble
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>Parfait pour jouer en famille</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>Tout le monde autour du même écran</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>Pas besoin de connexion internet</span>
                                </li>
                            </ul>
                            <Button className="w-full mt-4" size="lg">
                                Commencer en Local
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Mode Online */}
                    <Card
                        className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-blue-500"
                        onClick={() => onModeSelect('online')}
                    >
                        <CardHeader className="text-center">
                            <div className="mx-auto mb-4 w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                                <Globe className="w-10 h-10 text-blue-600" />
                            </div>
                            <CardTitle className="text-2xl">🌐 Partie en Ligne</CardTitle>
                            <CardDescription className="text-base mt-2">
                                Chaque joueur sur son propre appareil
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>Jouez à distance avec vos amis</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>Chacun voit son propre écran</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>Synchronisation en temps réel</span>
                                </li>
                            </ul>
                            <Button className="w-full mt-4" size="lg" variant="secondary">
                                Commencer en Ligne
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Stats Button */}
                {onViewStats && (
                    <div className="text-center mt-6">
                        <Button
                            onClick={onViewStats}
                            variant="outline"
                            size="lg"
                            className="gap-2"
                        >
                            <BarChart3 className="w-5 h-5" />
                            📊 Voir mes statistiques
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
