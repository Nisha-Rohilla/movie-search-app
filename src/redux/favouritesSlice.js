import { createSlice } from '@reduxjs/toolkit'

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: {
    movies: [],
  },
  reducers: {
    addFavourite: (state, action) => {
      state.movies.push(action.payload)
    },
    removeFavourite: (state, action) => {
      state.movies = state.movies.filter(
        (movie) => movie.imdbID !== action.payload
      )
    },
  },
})

export const { addFavourite, removeFavourite } = favouritesSlice.actions
export default favouritesSlice.reducer