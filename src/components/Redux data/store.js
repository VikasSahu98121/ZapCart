import { configureStore } from "@reduxjs/toolkit"
import Productlist from "./ProductStore"
import Cartslice from "./Cartslice"
 export const store=configureStore({
    reducer:{
        products:Productlist.reducer,
        cart:Cartslice.reducer
    }
})