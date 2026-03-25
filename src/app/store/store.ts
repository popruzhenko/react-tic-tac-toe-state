import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { ticTacToeReducer } from '../../features/ticTacToeSlice'
import { chatReducer } from '../../features/chatSlice'

const appReducer = combineReducers({
  ticTacToe: ticTacToeReducer,
  chat: chatReducer
})

const rootReducer = (state: any, action: any) => {
  if(action.type === 'RESET_APP') {
    state = undefined;
  }
  return appReducer(state, action);
}

export const store = configureStore({
  reducer: rootReducer
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch