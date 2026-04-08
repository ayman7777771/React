import { configureStore } from "@reduxjs/toolkit";
import adsReducer from "./Slice";
const store = configureStore({
  reducer: {
    ads: adsReducer,
  },
});
export default store;
