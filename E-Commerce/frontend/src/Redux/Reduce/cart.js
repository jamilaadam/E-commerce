import { createSlice } from "@reduxjs/toolkit";

const cart = createSlice({
    name: "productCart",
    initialState:{
        cartItems: []
    },
    reducers:{
        addToCart: (state,action) =>{
            const newData = action.payload;
            state.cartItems.push(newData);
        },
        removeCart: (state,action) =>{
            const indexItem = action.payload
            state.cartItems.splice(indexItem,1);
        }
    }
})

export const {addToCart, removeCart} = cart.actions
export default cart.reducer