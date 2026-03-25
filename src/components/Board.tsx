import { PlayerSpace } from "./PlayerSpace"
import type { BoardProps } from "../app/types/types"
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../app/store/store'
import { useEffect, useState } from "react"
import { resetGame } from "../features/ticTacToeSlice"

export const Board = ({players}: BoardProps) => {    
    const [player_one, player_two] = players;
    const [pOneScore, setPOneScore] = useState(0);
    const [pTwoScore, setPTwoScore] = useState(0);
    const dispatch = useDispatch();
    const { whoIsWin, whoAreRole, isDraw } = useSelector((state: RootState) => state.ticTacToe);
    
    const handlerReset = () => {
        setPOneScore(0);
        setPTwoScore(0);
        dispatch({type: 'RESET_APP'});
    }

    useEffect(() => {
        if(whoIsWin.X || whoIsWin.O || isDraw) {
            if(whoAreRole[player_one.id] === 'X' && whoIsWin['X'] 
                ||
                whoAreRole[player_one.id] === 'O' && whoIsWin['O']
            ) {
                setPOneScore(pOneScore + 1);
            }
            else if(
                whoAreRole[player_two.id] === 'X' && whoIsWin['X'] 
                ||
                whoAreRole[player_two.id] === 'O' && whoIsWin['O']
            ) {
                setPTwoScore(pTwoScore + 1);
            }
            const timeOut = setTimeout(() => dispatch(resetGame()), 5000);
            return () => clearTimeout(timeOut)
        }
    }, [whoIsWin.X, whoIsWin.O, isDraw, whoAreRole, player_one.id, player_two.id, dispatch]);  

    return (
        <>
            <div className="board">
                <header className="header-score">
                    <div className="container">
                        <h2>{player_one.id === 'one' ? 'Player 1' : ''}</h2>

                        <div className="score-block">
                            Score: {pOneScore + ':' + pTwoScore}

                            <button className="reset-button" onClick={handlerReset}>Reset</button>
                        </div>
                        
                        <h2>{player_two.id === 'two' ? 'Player 2' : ''}</h2>
                    </div>
                </header>
                <div className="game-place">
                    <div className="player-space">
                        <PlayerSpace id={player_one.id}/>
                    </div>
                    <div className="player-space">
                        <PlayerSpace id={player_two.id}/>
                    </div>
                </div>
            </div>
        </>
    )
}