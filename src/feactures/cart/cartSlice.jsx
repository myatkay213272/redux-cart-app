import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { openModal } from "../modal/modalSlice";
// import cartItems from "../../cartItems";

const url = 'https://www.course-api.com/react-useReducer-cart-project'

const initialState = {
    cartItem : [],
    amount:3,
    total:0,
    isLoading : true
}

export const getCartItems = createAsyncThunk('cart/getCartItems',
    async()=>{
    try{
        // console.log(name)
        // console.log(thunkAPI.getState())
        // thunkAPI.dispatch(openModal())
        const resp = await axios(url)
        return resp.data
    }catch(err){
        return thunkAPI.rejectWithValue('something went wrong')
    }
}) 

const cartSlice = createSlice({
    name:'cart',
    initialState,
    reducers:{
        clearCart : (state)=>{
           state.cartItem =[]
        },
        removeItem: (state,action) =>{
            const itemId = action.payload
            state.cartItem = state.cartItem.filter((item)=>item.id !== itemId)
        },
        increase : (state,{payload})=>{
            const cartItem = state.cartItem.find((item)=>item.id === payload.id)
            cartItem.amount = cartItem.amount + 1
        },
        decrease:(state,{payload})=>{
            const cartItem = state.cartItem.find((item)=>item.id === payload.id)
            cartItem.amount = cartItem.amount - 1
        },
        calculateTotals :(state) => {
            let amount = 0;
            let total = 0;
            const items =  state.cartItem || []

            items.forEach((item)=>{
                amount += item.amount
                total += item.amount * item.price
            })
            state.amount = amount
            state.total = total

        }
    },
    extraReducers:(builder)=>{
        builder
            .addCase(getCartItems.pending,(state)=>{
                state.isLoading = true
            })
            .addCase(getCartItems.fulfilled,(state,action)=>{
                // console.log(action)
                state.isLoading = false
                state.cartItem = action.payload
            })
            .addCase(getCartItems.rejected,(state,action)=>{
                state.isLoading = false
            })
    }
    
})

export const {clearCart,removeItem ,increase ,decrease,calculateTotals} = cartSlice.actions

export default cartSlice.reducer