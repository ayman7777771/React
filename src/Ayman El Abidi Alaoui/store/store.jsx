import { configureStore } from "@reduxjs/toolkit";
import eleveReducer from "./eleveSlice";

const store = configureStore({
  reducer: {
    eleve: eleveReducer,
  },
});

export default store;
