import {configureStore} from "@reduxjs/toolkit"; 
import stagaireR from "./StagaireSlice";
const store=configureStore({
    reducer:{
        stagaire:stagaireR,
    },
});
export default store;