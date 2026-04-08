import { configureStore } from "@reduxjs/toolkit";
import calcR from "./Featchers/calcs/calc";
export const store = configureStore({
  reducer: {
    calc: calcR,
  },
});
