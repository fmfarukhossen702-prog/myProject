import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: [],
    active: false,
  },
  reducers: {
    productReducer: (state, action) => {
      state.value = action.payload;
      console.log(state.value);
    },
    // active func navbar 
    activeReducer:(state, action) =>{
      state.active = action.payload
    }
  },

});

// Action creators are generated for each case reducer function
export const { productReducer, activeReducer } = counterSlice.actions;

export default counterSlice.reducer;
