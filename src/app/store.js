import { configureStore } from "@reduxjs/toolkit";
import calcReducer from "../features/calcs/calcSlice";
import wetherApiSlice from "../features/wether/WetherApiSlice"
// this is my main data container
export const store = configureStore({
  reducer: {
    calc: calcReducer,
    wether : wetherApiSlice ,
  },
});
