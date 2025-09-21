import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from '../slices/Slice'

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
})