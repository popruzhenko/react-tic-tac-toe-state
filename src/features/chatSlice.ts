import { createSlice } from '@reduxjs/toolkit'
import type { ChatMessage } from '../app/types/types'
import type { PayloadAction } from '@reduxjs/toolkit'

export const chatSlice = createSlice({
    name: 'chat',
    initialState: {
        messageStore: [] as ChatMessage[]
    },
    reducers: {
        setMessage(state, action: PayloadAction<ChatMessage>) {
            const {id, message, time} = action.payload;           

            state.messageStore = [...state.messageStore, {id, message, time}];
        }
    }
})

export const { setMessage } = chatSlice.actions
export const chatReducer = chatSlice.reducer;