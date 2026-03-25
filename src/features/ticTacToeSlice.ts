import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { step, moveStepPayload, PlayerID } from '../app/types/types'

const winLines = {
  g:  [8, 1, 6],
  g1: [3, 5, 7],
  g2: [4, 9, 2],
  v:  [8, 3, 4],
  v1: [1, 5, 9],
  v2: [6, 7, 2],
  d:  [6, 5, 4],
  d1: [8, 5, 2]
}

function checkWinPlayerHelper(state: any) {
  if(state.totalMoves >= 5) {
    const currentPlayer = state.currentPlayer;
    if (currentPlayer !== null) {
      const p: number[] = state.players[currentPlayer];
      const lastStep = p[p.length - 1];
      const preSet = p.slice(0, -1);
      let isWin = false;
      for(let i = 0; i < preSet.length; i++) {
        for(let j = i + 1; j < preSet.length; j++) {
          if(preSet[i] + preSet[j] + lastStep === 15) {
            state.winCombination = [lastStep, preSet[i], preSet[j]];
            isWin = true;
          }
        }
      }      
      if (isWin) {
        state.whoIsWin[currentPlayer] = true;      
      } else if(state.totalMoves === 9) state.isDraw = true;
    }
  }
}

function firstMove(state: any, player: PlayerID) {
  if(state.totalMoves === 0) {
      state.currentPlayer = state.firstStep;
      if(player === 'one') {
        state.whoAreRole['one'] = state.firstStep;
        state.whoAreRole['two'] = state.firstStep === 'X' ? 'O' : 'X';
      } else {
        state.whoAreRole['two'] = state.firstStep;
        state.whoAreRole['one'] = state.firstStep === 'X' ? 'O' : 'X';
      }
  }
}

const initialState = {
  firstStep: "X",
  whoAreRole: {
      one: null as step,
      two: null as step
  },
  isDraw: false,
  whoIsWin: {
      X: false,
      O: false
  },
  totalMoves: 0,
  magicSquare: [8, 1, 6, 3, 5, 7, 4, 9, 2],
  players:{
      X: [] as number[],
      O: [] as number[]
  },
  storeSteps: [null, null, null, null, null, null, null, null, null] as step[],
  currentPlayer: null as step,
  winCombination: [] as number[],
  winLine: '' as string
};


const ticTacToeSlice = createSlice({
  name: 'ticTacToe',
  initialState: initialState,
  reducers: {
    checkWinPlayer(state) {
        checkWinPlayerHelper(state);
    }, 

    moveStep(state, action: PayloadAction<moveStepPayload>) {
        const c = action.payload.magicDigit;
        if(state.currentPlayer === null) firstMove(state, action.payload.player);
        const cP = state.currentPlayer;
        if(cP !== null && state.storeSteps[state.magicSquare.indexOf(c)] === null) {
          state.players[cP].push(c);
          const cellIndex = state.magicSquare.indexOf(c);
          state.storeSteps[cellIndex] = cP;
          state.totalMoves += 1;
        }        
        checkWinPlayerHelper(state);
        if(cP !== null && !state.whoIsWin[cP]) state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
    },

    takeWinLine(state) {
      for(const [role, isWin] of Object.entries(state.whoIsWin)) {
        if(isWin) {
          for(const [key, arr] of Object.entries(winLines)) {
            if(arr.every(digit => state.winCombination.includes(digit))) state.winLine = key;
          }
        }
      }
    },
    
    resetGame: () => initialState 
  }
});

export const { moveStep, checkWinPlayer, takeWinLine, resetGame } = ticTacToeSlice.actions
export const ticTacToeReducer = ticTacToeSlice.reducer;