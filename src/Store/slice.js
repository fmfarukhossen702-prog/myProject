import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: [],
  },
  reducers: {
    productReducer: (state,action) => {
       state.value = action.payload;
    console.log(state.value)
    },
   
  },
});

// Action creators are generated for each case reducer function
export const { productReducer } = counterSlice.actions;

export default counterSlice.reducer;
