import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  result: null,
};

export const calcSlice = createSlice({
  name: "calc",
  initialState,
  reducers: {
    sum: (currentState, action) => {
      const sum =
        Number(action.payload.firstNumber) +
        Number(action.payload.secondNumber);
      currentState.result = sum;
    },
    sub: (currentState, action) => {
      currentState.result =
        action.payload.firstNumber - action.payload.secondNumber;
    },
    mul: (currentState, action) => {
      currentState.result =
        action.payload.firstNumber * action.payload.secondNumber;
    },
    div: (currentState, action) => {
      currentState.result =
        action.payload.firstNumber / action.payload.secondNumber;
    },
  },
});

// export all function i need to use in component
export const { sum, sub, mul, div } = calcSlice.actions;

export default calcSlice.reducer;
