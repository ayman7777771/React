import { configureStore } from "@reduxjs/toolkit";
import tachesReducer from "./tachesSlice";

export const store = configureStore({
  reducer: {
    taches: tachesReducer
  }
});
