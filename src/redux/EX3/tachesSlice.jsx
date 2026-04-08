import { createSlice } from "@reduxjs/toolkit";

const tachesSlice = createSlice({
  name: "taches",
  initialState: {
    listTaches: []
  },
  reducers: {
    ajouter: (state, action) => {
      state.listTaches.push({
        id: Date.now(),
        nom: action.payload
      });
    },

    supprimer: (state, action) => {
      state.listTaches = state.listTaches.filter(
        t => t.id !== action.payload
      );
    }
  }
});

export const { ajouter, supprimer } = tachesSlice.actions;
export default tachesSlice.reducer;
