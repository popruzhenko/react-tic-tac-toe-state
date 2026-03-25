
export type step = "X" | "O" | null;

export type moveStepPayload = {
    magicDigit: number,
    player: PlayerID
}

export type PlayerID = 'one' | 'two';

export type ChatMessage = {
    id: PlayerID,
    message: string,
    time: string
}
export interface PlayerProps {
    id: PlayerID
}

export interface BoardProps {
    players: PlayerProps[]
}