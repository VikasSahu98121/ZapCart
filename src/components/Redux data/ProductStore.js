import { createSlice } from "@reduxjs/toolkit";
 const initialState={

    Products:[]
}
const Productlist=createSlice(
    {
        initialState,
        name:"products",
        reducers:{
            setProduct:(state,action)=>{
                state.Products=[...state.Products,...action.payload]
            }
          
        }
    }
)
export const {setProduct}=Productlist.actions
export default Productlist