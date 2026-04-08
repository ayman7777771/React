import { configureStore } from "@reduxjs/toolkit";
import listRed from './slice'
const store=configureStore({
    reducer:{
        listStore:listRed,
    }
});
export default store;