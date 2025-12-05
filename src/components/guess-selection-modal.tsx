'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Player } from '@/types/game'
import { Trophy } from 'lucide-react'
import { useSounds } from '@/hooks/use-sounds'

interface GuessSelectionModalProps {
    open: boolean
    players: Player[]
    onSelect: (playerId: string) => void
    onNobody: () => void
}

export function GuessSelectionModal({
    open,
    players,
    onSelect,
    onNobody
}: GuessSelectionModalProps) {
    const nonLeaderPlayers = players.filter(p => !p.isLeader)

    return (
        <Dialog open={open} onOpenChange={() => {
            // Prevent closing - modal can only be closed by selecting an option
        }}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-2xl text-center flex items-center justify-center gap-2">
                        <Trophy className="w-8 h-8 text-yellow-500" />
                        Qui a deviné le mot ?
                    </DialogTitle>
                </DialogHeader>

                <div className="grid grid-cols-2 gap-3 mt-6">
                    {nonLeaderPlayers.map(player => (
                        <Button
                            key={player.id}
                            onClick={() => onSelect(player.id)}
                            size="lg"
                            className="h-16 text-lg font-semibold bg-green-600 hover:bg-green-700"
                        >
                            {player.name}
                        </Button>
                    ))}
                </div>

                <Button
                    variant="destructive"
                    onClick={onNobody}
                    className="mt-4 w-full h-14 text-lg"
                    size="lg"
                >
                    ❌ Personne n'a deviné
                </Button>
            </DialogContent>
        </Dialog>
    )
}
