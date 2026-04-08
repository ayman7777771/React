import { configureStore } from "@reduxjs/toolkit";
import livreReducer from "./booksReducer";
const Store = configureStore({
  reducer: {
    livre: livreReducer,
  },
});
export default Store;