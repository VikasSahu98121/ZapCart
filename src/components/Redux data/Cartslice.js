import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  counterStep: 0,
  storecart: [],
  sum: 0
}

export const Cartslice = createSlice({
  name: "carts",
  initialState,
  reducers: {
    Removecart: (state, action) => {
      const payload = action.payload;
      state.storecart = state.storecart.filter((item) => item.id !== payload.id);
      state.sum = state.sum - action.payload.price
      state.counterStep -= 1;
    },
    Addcart: (state, action) => {


      state.storecart.push(action.payload);
      state.counterStep += 1;
      state.sum = state.sum + action.payload.price


    },

  }
});

export const { Addcart, Removecart } = Cartslice.actions;
export default Cartslice;
