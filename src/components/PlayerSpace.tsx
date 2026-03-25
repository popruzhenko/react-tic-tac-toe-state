import { GamePlatePlayer } from "./GamePlatePlayers";
import { Chat } from "./Chat";
import type { PlayerProps } from "../app/types/types";

export const PlayerSpace = (player: PlayerProps) => {
    

    return (
        <>
            <div className="plate-space">
                <GamePlatePlayer id={player.id}/>
            </div>
            <div className="chat-space">
                <Chat id={player.id}/>
            </div>
        </>
    );
}