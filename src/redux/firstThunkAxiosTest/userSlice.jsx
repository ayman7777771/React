//UserSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

//createAsyncThunk génère les types d’actions: pending, fulfilled et rejected
const getUsers = createAsyncThunk("users/getUsers", () => {
  return axios
    .get("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.data);
});

//Création du slice
export const userSlice = createSlice({
  name: "users",
  initialState: {
    loading: false,
    users: [],
    error: "",
  },
  reducers: {
    viderList: (state, action) => {
      state.users = [];
    },
  },

  //extraReducers permet répondre et de mettre à jour son propre état en réponse à d'autres types d'actions
  //extraReducers utilise l’objet builder qui va modifier le state selon le cycle de vie de l’action asynchrone
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => {
        state.error = null;
        state.loading = true;
      })

      .addCase(getUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })

      .addCase(getUsers.rejected, (state, action) => {
        state.error = action.error.message;
        state.users = [];
        state.loading = false;
      });
  },
});

export const { viderList } = userSlice.actions;
export { getUsers };
export default userSlice.reducer;