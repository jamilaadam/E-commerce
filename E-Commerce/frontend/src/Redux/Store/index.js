import { configureStore } from "@reduxjs/toolkit";
import cart from "../Reduce/cart";
import { combineReducers } from "redux";
import persistReducer from "redux-persist/es/persistReducer";
import storage from "redux-persist/lib/storage";

const config ={
    key: "root",
    storage
}
const AllReducers = combineReducers({
    productCart: cart
})
const Reducers = persistReducer(config, AllReducers)

const Store = configureStore({
    reducer: Reducers
        
    
})

export default Store;