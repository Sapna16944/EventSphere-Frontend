import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
  name: "favorites",
  initialState: {
    name:"sapna"
  },
  reducers: {
    toggleFavorite(state, action) {
      state.name=action.payload;
    },

    removeFavorite(state) {},

    clearFavorite(state) {},
  },
});



export const { toggleFavorite, removeFavorite, clearFavorite } =
  favoriteSlice.actions; //update the state

export default favoriteSlice.reducer; //connect with store
