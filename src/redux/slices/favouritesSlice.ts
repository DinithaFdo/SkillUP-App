import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Course, FavouritesState } from '../../types';

const initialState: FavouritesState = {
  items: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addToFavourites: (state, action: PayloadAction<Course>) => {
      const exists = state.items.find(item => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFromFavourites: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearFavourites: (state) => {
      state.items = [];
    },
    restoreFavourites: (state, action: PayloadAction<Course[]>) => {
      state.items = action.payload;
    },
  },
});

export const {
  addToFavourites,
  removeFromFavourites,
  clearFavourites,
  restoreFavourites,
} = favouritesSlice.actions;

export default favouritesSlice.reducer;
