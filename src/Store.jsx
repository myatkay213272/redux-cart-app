import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './feactures/cart/cartSlice'
import modalReducer from './feactures/modal/modalSlice'

export const store = configureStore({
    reducer:{
        cart:cartReducer,
        modal:modalReducer
    }
})