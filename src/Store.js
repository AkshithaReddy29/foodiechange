// Imports configureStore to create and configure the Redux store.
import { configureStore } from "@reduxjs/toolkit";

// Imports the CartReducer from the CartSlice file.
import CartReducer from "./CartSlice";

// Creates the Redux store to manage the application's state.
const Store = configureStore({
  // Registers all reducers used in the application.
  reducer: {
    // Connects CartReducer to the cart section of the Redux store.
    cart: CartReducer,
  },
});

// Exports the store so it can be used throughout the application.
export default Store;