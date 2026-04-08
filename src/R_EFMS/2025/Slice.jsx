import { createSlice } from "@reduxjs/toolkit";
import { annonces, categories, regions, users } from "db.js";
import { connect } from "react-redux";
const adsSlice = createSlice({
  name: "ads",
  initialState: { annonces, categories, regions, users,userConnecter: null },
  reducers: {
    insert: (state, action) => {
      let found = state.annonces.find((a) => a.id == action.payload.id);
      if (!found) {
        state.annonces = [...state.annonces, action.payload];
      }
    },
    modifier: (state, action) => {
      let found = state.annonces.find((a) => a.id == action.payload.id);
      if (found) {
        Object.assign(found, action.payload);
      }

      state.annonces=state.annonces.map(a=>(
        a.id==action.id? action.payload:a
      ));
    },
    supprimer: (state, action) => {
      state.annonces = state.annonces.filter((a) => a.id !== action.payload);
    },
    connecter:(st,action)=>{
      st.userConnecter=action.payload
    },
    deConnecter:(st,action)=>{
      st.userConnecter=null;
    }

  },
});

// export {} = adsSlice.actions;
export default adsSlice.reducer;
