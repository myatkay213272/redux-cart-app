import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './feactures/cart/cartSlice'

export const store = configureStore({
    reducer:{
        cart:cartReducer
    }
})