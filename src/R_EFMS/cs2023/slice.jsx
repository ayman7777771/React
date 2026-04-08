import { createSlice } from "@reduxjs/toolkit";
import { ajouter } from "../../redux/tp7COntrole/TutoSlice";

const slice=createSlice({
    name:'user',
    initialState: {list:[],
    },
    reducers:{
        ajouter:(state,action)=>{
            state.list.push(action.payload);
        }
    }

});

export const{ajouter}=slice.actions;
export default slice.reducer;