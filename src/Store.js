// Importing configureStore to create the Redux store
import { configureStore } from "@reduxjs/toolkit";

// Importing the CartReducer to manage cart data
import CartReducer from "./CartSlice";

// Creating the Redux store and adding the cart reducer
const Store = configureStore({
  reducer: {
    cart: CartReducer, // Managing cart-related state
  },
});

// Exporting the store to use throughout the application
export default Store;