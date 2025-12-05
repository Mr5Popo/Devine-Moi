'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { ArrowLeft, Plus, Trash2, Play } from 'lucide-react'
import { GameConfig } from '@/types/game'
import { gameCategories, getCategoriesByDifficulty } from '@/lib/game-data'

interface OfflineSetupProps {
    onStart: (playerNames: string[], config: GameConfig) => void
    onBack: () => void
}

export function OfflineSetup({ onStart, onBack }: OfflineSetupProps) {
    const [playerNames, setPlayerNames] = useState<string[]>(['', ''])
    const [roundTime, setRoundTime] = useState(90)
    const [roundCount, setRoundCount] = useState(5)
    const [difficulty, setDifficulty] = useState<'facile' | 'moyen' | 'difficile'>('facile')
    const [selectedCategory, setSelectedCategory] = useState('fruits')  // Default to first facile category

    // Filter categories by difficulty
    const availableCategories = getCategoriesByDifficulty(difficulty)

    const handleAddPlayer = () => {
        if (playerNames.length < 6) {
            setPlayerNames([...playerNames, ''])
        }
    }

    const handleRemovePlayer = (index: number) => {
        if (playerNames.length > 2) {
            setPlayerNames(playerNames.filter((_, i) => i !== index))
        }
    }

    const handlePlayerNameChange = (index: number, name: string) => {
        const newNames = [...playerNames]
        newNames[index] = name
        setPlayerNames(newNames)
    }

    const handleStart = () => {
        // Validate all players have names
        const validNames = playerNames.filter(name => name.trim() !== '')

        if (validNames.length < 2) {
            alert('Il faut au moins 2 joueurs avec des noms !')
            return
        }

        const config: GameConfig = {
            playerCount: validNames.length,
            roundTime,
            roundCount,
            category: selectedCategory
        }

        onStart(validNames, config)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 p-4">
            <div className="max-w-2xl mx-auto pt-8">
                {/* Header */}
                <div className="flex items-center mb-6">
                    <Button variant="ghost" onClick={onBack} className="mr-4">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <h1 className="text-3xl font-bold text-purple-800">Configuration du Mode Local</h1>
                </div>

                <div className="space-y-6">
                    {/* Players */}
                    <Card>
                        <CardHeader>
                            <CardTitle>👥 Joueurs</CardTitle>
                            <CardDescription>Entrez les noms de tous les joueurs (2-6 joueurs)</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {playerNames.map((name, index) => (
                                <div key={index} className="flex gap-2">
                                    <div className="flex-1">
                                        <Label className="text-sm">Joueur {index + 1}</Label>
                                        <Input
                                            value={name}
                                            onChange={(e) => handlePlayerNameChange(index, e.target.value)}
                                            placeholder={`Nom du joueur ${index + 1}`}
                                        />
                                    </div>
                                    {playerNames.length > 2 && (
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => handleRemovePlayer(index)}
                                            className="mt-6"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    )}
                                </div>
                            ))}

                            {playerNames.length < 6 && (
                                <Button
                                    variant="outline"
                                    onClick={handleAddPlayer}
                                    className="w-full"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    Ajouter un joueur
                                </Button>
                            )}
                        </CardContent>
                    </Card>

                    {/* Round Time */}
                    <Card>
                        <CardHeader>
                            <CardTitle>⏱️ Temps par round</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <Label>Durée</Label>
                                    <span className="font-bold text-purple-600">{roundTime}s</span>
                                </div>
                                <Slider
                                    value={[roundTime]}
                                    onValueChange={(value) => setRoundTime(value[0])}
                                    min={30}
                                    max={180}
                                    step={15}
                                    className="w-full"
                                />
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>30s</span>
                                    <span>3min</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Round Count */}
                    <Card>
                        <CardHeader>
                            <CardTitle>🎯 Nombre de rounds</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <Label>Manches</Label>
                                    <span className="font-bold text-purple-600">{roundCount}</span>
                                </div>
                                <Slider
                                    value={[roundCount]}
                                    onValueChange={(value) => setRoundCount(value[0])}
                                    min={3}
                                    max={15}
                                    step={1}
                                    className="w-full"
                                />
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>3 manches</span>
                                    <span>15 manches</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Difficulty */}
                    <Card>
                        <CardHeader>
                            <CardTitle>🎯 Niveau de Difficulté</CardTitle>
                            <CardDescription>Adapté à tous les niveaux</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-3 gap-3">
                                <Button
                                    variant={difficulty === 'facile' ? 'default' : 'outline'}
                                    className={difficulty === 'facile' ? 'bg-green-600 hover:bg-green-700' : ''}
                                    onClick={() => {
                                        setDifficulty('facile')
                                        setSelectedCategory('fruits')  // Reset to first category
                                    }}
                                >
                                    🟢 Facile
                                </Button>
                                <Button
                                    variant={difficulty === 'moyen' ? 'default' : 'outline'}
                                    className={difficulty === 'moyen' ? 'bg-orange-600 hover:bg-orange-700' : ''}
                                    onClick={() => {
                                        setDifficulty('moyen')
                                        setSelectedCategory('movies')  // Reset to first category
                                    }}
                                >
                                    🟠 Moyen
                                </Button>
                                <Button
                                    variant={difficulty === 'difficile' ? 'default' : 'outline'}
                                    className={difficulty === 'difficile' ? 'bg-red-600 hover:bg-red-700' : ''}
                                    onClick={() => {
                                        setDifficulty('difficile')
                                        setSelectedCategory('celebrities')  // Reset to first category
                                    }}
                                >
                                    🔴 Difficile
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Category */}
                    <Card>
                        <CardHeader>
                            <CardTitle>🎭 Catégorie</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-3">
                                {availableCategories.map((category) => (
                                    <Button
                                        key={category.id}
                                        variant={selectedCategory === category.id ? 'default' : 'outline'}
                                        onClick={() => setSelectedCategory(category.id)}
                                        className="h-auto py-4"
                                    >
                                        <div className="text-center">
                                            <div className="text-2xl mb-1">{category.icon}</div>
                                            <div className="font-semibold">{category.name}</div>
                                        </div>
                                    </Button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Start Button */}
                    <Button
                        onClick={handleStart}
                        size="lg"
                        className="w-full text-lg py-6"
                    >
                        <Play className="w-5 h-5 mr-2" />
                        Commencer la partie !
                    </Button>
                </div>
            </div>
        </div>
    )
}
