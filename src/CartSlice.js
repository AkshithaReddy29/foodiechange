
// Importing createSlice from Redux Toolkit
// createSlice is used to create Redux state and reducers in one place
import { createSlice } from "@reduxjs/toolkit";

// Creating a Redux slice named CartSlice
// A slice contains the state and functions used to manage cart data
const CartSlice = createSlice({

  // Name of the Redux slice
  // This identifies the cart section in the Redux store
  name: "cart",

  // initialState defines the default data of the cart
  // items stores selected food items
  // orders stores previously placed orders
  initialState: {
    items: [],
    orders: [],
  },

  // Reducers contain functions that modify the Redux state
  reducers: {

    // ADD ITEM TO CART
    // This function adds a food item to the cart
    addToCart: (state, action) => {

      // action.payload contains the food item received from the component
      const newItem = action.payload;

      // Use ID if available, otherwise use food name
      // ?? is the nullish coalescing operator
      // It selects the food name when ID is null or undefined
      const itemId = newItem.id ?? newItem.name;

      // find() checks whether the selected food item already exists in the cart
      // Compares the ID or food name of existing items
      const existingItem = state.items.find(
        (item) => (item.id ?? item.name) === itemId
      );

      // Checks whether the food item already exists
      if (existingItem) {

        // If item exists, increase its quantity by one
        existingItem.quantity += 1;

      } else {

        // If item does not exist, add it to the cart
        // ...newItem copies all properties of the selected food item
        // id stores the unique item identifier
        // quantity is initially set to 1
        state.items.push({
          ...newItem,
          id: itemId,
          quantity: 1,
        });
      }
    },

    // REMOVE ITEM
    // This function removes a particular food item from the cart
    removeFromCart: (state, action) => {

      // filter() creates a new array without the selected item
      // action.payload contains the ID of the item to remove
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // INCREASE QUANTITY
    // This function increases the quantity of a selected food item
    increaseQuantity: (state, action) => {

      // find() searches for the food item using its ID
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      // Checks whether the item exists in the cart
      if (item) {

        // Increases the quantity by one
        item.quantity += 1;
      }
    },

    // DECREASE QUANTITY
    // This function decreases the quantity of a selected food item
    decreaseQuantity: (state, action) => {

      // Searches for the selected item using its ID
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      // Checks whether the item exists
      if (item) {

        // Checks whether the quantity is greater than one
        if (item.quantity > 1) {

          // Decreases the quantity by one
          item.quantity -= 1;

        } else {

          // If quantity is one, remove the item completely
          // filter() keeps all items except the selected item
          state.items = state.items.filter(
            (item) => item.id !== action.payload
          );
        }
      }
    },

    // PLACE ORDER
    // This function places an order using the items in the cart
    placeOrder: (state) => {

      // Checks whether the cart contains at least one item
      if (state.items.length > 0) {

        // Calculates the total price of all cart items
        // reduce() adds price multiplied by quantity for each item
        const total = state.items.reduce(
          (sum, item) =>
            sum + item.price * item.quantity,
          0
        );

        // push() adds the new order to the orders array
        state.orders.push({

          // Copies the current cart items into the order
          items: [...state.items],

          // Stores the total order amount
          total: total,

          // Stores the current date and time of the order
          date: new Date().toLocaleString(),
        });

        // Clears the cart after placing the order
        state.items = [];
      }
    },

    // CLEAR CART
    // This function removes all food items from the cart
    clearCart: (state) => {

      // Assigns an empty array to items
      state.items = [];
    },

  },
});

// Exporting all reducer actions
// These actions can be imported and used in components
export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  placeOrder,
} = CartSlice.actions;

// Exporting the reducer
// The reducer is registered in the Redux store to manage cart state
export default CartSlice.reducer;