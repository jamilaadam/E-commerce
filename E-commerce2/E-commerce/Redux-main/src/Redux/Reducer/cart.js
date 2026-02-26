import { createSlice } from "@reduxjs/toolkit";

const cart = createSlice({
    name: "productCart",
    initialState: {
        CartItems : []
    },
    reducers: { 
        addToCart : (state, action) => {
            const NewData = action.payload
            state.CartItems.push(NewData)
        },
        removeCart : (state, action) => {
            const indexItem = action.payload
            state.CartItems.splice(indexItem, 1)
        } 
    }
    
})

export const {addToCart, removeCart } = cart.actions
export default cart.reducer