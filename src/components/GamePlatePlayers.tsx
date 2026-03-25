
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../app/store/store'
import { moveStep, takeWinLine } from '../features/ticTacToeSlice'
import type { PlayerID } from '../app/types/types'
import { useEffect } from 'react'

interface GamePlatePlayerProps {
  id: PlayerID
}

export const GamePlatePlayer = (player: GamePlatePlayerProps) => {
    const { whoAreRole, magicSquare, storeSteps, currentPlayer, whoIsWin, winLine, isDraw } = useSelector((state: RootState) => state.ticTacToe);
    const dispatch = useDispatch<AppDispatch>();
    const id = player.id;      

    const disabledMove = () => {
        if(isDraw) return true;
        if(whoIsWin['X'] || whoIsWin['O']) return true;
        if(whoAreRole[id] === currentPlayer) {return false} 
        else { return true };
    }

    const getTitleText = () => {
        if (isDraw) return "Draw";
        if (whoIsWin["X"] || whoIsWin["O"]) {
            return whoAreRole[id] === currentPlayer ? "You win!" : "You lost!";
        }
        if (currentPlayer === null) return "Game started! Make your first step!";
        if (whoAreRole[id] === currentPlayer) return "Your turn:";
        return "Wait your opponent.";
    };

    const getTitleClass = () => {
        if (isDraw) return "title-turn";
        if (whoIsWin["X"] || whoIsWin["O"]) {
            return `title-turn ${whoAreRole[id] === currentPlayer ? "win" : "lost"}`;
        }
        return "title-turn";
    };

    const titleShow = () => {
        return <h1 className={getTitleClass()}>{getTitleText()}</h1>;
    }

    useEffect(()=> {
        if(whoIsWin['X'] || whoIsWin['O']) dispatch(takeWinLine());
    }, [whoIsWin['X'], whoIsWin['O'], dispatch]);    

    return (
        <div className="game-plate-cover" >
            {titleShow()}            
            <fieldset className="game-plate" disabled={disabledMove()}>                          
                {storeSteps.map((cell, index) => (
                    <button
                        key={magicSquare[index]}
                        id={magicSquare[index].toString()}
                        className={storeSteps[index] === null ? 'game-cell' : 'game-cell cell-'+storeSteps[index].toLowerCase()}
                        onClick={() => dispatch(moveStep({ magicDigit: magicSquare[index], player: id }))}
                        disabled={storeSteps[index] !== null}
                    >
                    </button>
                ))}
                <div className={winLine !== '' ? 'win-line-box ' + winLine : 'none'}>
                    <div className={winLine !== '' ? 'win-line' : 'none'}></div>
                </div>   
            </fieldset>
        </div>
    )
}