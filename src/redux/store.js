import { configureStore } from '@reduxjs/toolkit'
import favouritesSlice from './favouritesSlice.js'

export const store = configureStore({
  reducer: {
    favourites: favouritesSlice,
  },
})