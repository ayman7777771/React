import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  result: null,
};
export const calcSlice = createSlice({
  name: "calc",
  initialState,
  reducers: {
    add: (currentState, action) => {
      const sum = Number(action.payload.firstNmI) + Number(action.payload.secondNmI);
      currentState.result=sum
    },
    subtract: (state,action)=>{
      const {firstNmI,secondNmI}=action.payload
      state.result=firstNmI - secondNmI

    },
    Mult: (state,actions)=>{
      const {firstNmI,secondNmI}=actions.payload
      state.result=Number(firstNmI) * Number(secondNmI);
    },
    Div:(state,action)=>{
      state.result=Number(action.payload.firstNmI) / Number(action.payload.secondNmI);
    }
  },
});
export const { add, subtract, Mult, Div} = calcSlice.actions;
export default calcSlice.reducer;