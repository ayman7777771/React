import { createSlice } from "@reduxjs/toolkit";
import {
  fetchStagiares,
  createStagaire,
  updateStagaire,
  deleteStagaire,
} from "./ActionThunk";
const stagiareSlice=createSlice({
    name: "gestionStagaire",
    initialState:{
        List:[],
        loading:false,
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchStagiares.pending,(state)=>{
            state.loading=true;
        })
        .addCase(fetchStagiares.fulfilled,(state,action)=>{
            state.loading=false;
            state.List=action.payload;
        })
        .addCase(fetchStagiares.rejected,(state)=>{
            state.loading=false;
        })
        //
        .addCase(createStagaire.pending,(state)=>{
            state.loading=true;
        })
        .addCase(createStagaire.fulfilled,(state,action)=>{
            state.loading=false;
            state.List.push(action.payload);
        })
        .addCase(createStagaire.rejected,(state)=>{
            state.loading=false;
        })
        //
        .addCase(updateStagaire.pending,(state)=>{
            state.loading=true;
        })
        .addCase(updateStagaire.fulfilled,(state,action)=>{
            state.loading=false;
            state.List=state.List.map(i=>
                i.id===action.payload.id ?action.payload:i
            )
        })
        .addCase(updateStagaire.rejected,(state)=>{
            state.loading=false;
        })
        //
        .addCase(deleteStagaire.pending,(state)=>{
            state.loading=true;
        })
        .addCase(deleteStagaire.fulfilled,(state,action)=>{
            state.loading=false;
            state.List=state.List.filter(i=>i.id!==action.payload);
        })
        .addCase(deleteStagaire.rejected,(state)=>{
            state.loading=false;
        })
    },
});
export default stagiareSlice.reducer;