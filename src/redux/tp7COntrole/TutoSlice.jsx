import { listeTuto } from "./data";
import { createSlice } from "@reduxjs/toolkit";
const tutoSlice = createSlice({
  name: "tuto",
  initialState: { List: listeTuto },
  reducers: {
    ajouter: (st, action) => {
      const found=st.List.find((t) => t.code === action.payload.code)
      if (!found) {
        st.List = [...st.List, action.payload];
      }
    },
    modifier: (state, action) => {
      state.List = state.List.map((t) =>
        t.code === action.payload.code ? action.payload : t
      );
    },
    supprimer: (state, action) => {
      state.List = state.List.filter((t) => t.code !== action.payload);
    },
  },
});
export const { ajouter, modifier, supprimer } = tutoSlice.actions;
export default tutoSlice.reducer;
