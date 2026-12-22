
// Importing React to create the Cart component
import React from "react";

// useSelector: Used to access data from the Redux store
// useDispatch: Used to send actions to the Redux store
import { useSelector, useDispatch } from "react-redux";

// Importing cart actions from CartSlice
// removeFromCart: Removes a particular item from the cart
// increaseQuantity: Increases the quantity of an item
// decreaseQuantity: Decreases the quantity of an item
// clearCart: Removes all items from the cart
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "./CartSlice";

// Importing CSS file to apply styling to the Cart page
import "./App.css";

// Importing toast to display notification messages
import { toast } from "react-toastify";

// Importing QRCode to generate a QR code for UPI payment
import {QRCode} from "react-qr-code";

// Cart component: Displays selected food items and payment details
function Cart() {

  // useDispatch creates a function to dispatch Redux actions
  const dispatch = useDispatch();

  // Get cart items from the Redux store
  // state.cart.items accesses the items stored inside the cart
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Calculate the total amount of all items in the cart
  // reduce() adds the price multiplied by quantity for every item
  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // return() displays the Cart page UI
  return (
    <div className="cart-page">

      {/* Cart header displays the page heading and Clear Cart button */}
      <div className="cart-header">
        <h1 className="cart-heading">
          🛒 Selected Items
        </h1>

        {/* Conditional rendering:
            Displays Clear Cart button only when the cart has items */}
        {cartItems.length > 0 && (
          <button
            className="clear-cart-btn"

            // When clicked, clearCart action removes all cart items
            // toast.warning displays a warning notification
            onClick={() => {
              dispatch(clearCart());
              toast.warning("Cart cleared successfully!");
            }}
          >
            🗑 Clear Cart
          </button>
        )}
      </div>

      {/* Checks whether the cart is empty */}
      {/* If empty, displays an empty cart message */}
      {/* Otherwise, displays the selected food items */}
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
        </div>
      ) : (
        <>
          {/* Container for displaying all selected food items */}
          <div className="cart-container">

            {/* map() loops through each item in the cart */}
            {/* Creates an individual card for every food item */}
            {cartItems.map((item) => (
              <div className="cart-card" key={item.id || item.name}>

                {/* Displays the food item name */}
                <h2>{item.name}</h2>

                {/* Displays the price of one item */}
                <p className="cart-price">
                  Price: ₹{item.price}
                </p>

                {/* Quantity controls allow users to increase or decrease quantity */}
                <div className="quantity-controls">

                  {/* Decrease quantity button */}
                  <button
                    className="quantity-btn decrement-btn"

                    // Dispatches decreaseQuantity action
                    // Passes the item ID to identify which item to update
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                  >
                    −
                  </button>

                  {/* Displays the current quantity of the item */}
                  <span className="quantity">
                    {item.quantity}
                  </span>

                  {/* Increase quantity button */}
                  <button
                    className="quantity-btn increment-btn"

                    // Dispatches increaseQuantity action
                    // Increases the selected item's quantity by one
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                  >
                    +
                  </button>

                </div>

                {/* Calculates and displays the subtotal of an item */}
                {/* Subtotal = Item price × Item quantity */}
                <h3 className="item-total">
                  Subtotal: ₹{item.price * item.quantity}
                </h3>

                {/* Remove Item button removes a particular food item */}
                <button
                  className="remove-btn"

                  // Dispatches removeFromCart action
                  // toast.error displays a removal notification
                  onClick={() => {
                    dispatch(removeFromCart(item.id));
                    toast.error(`${item.name} removed from cart!`);
                  }}
                >
                  Remove Item
                </button>

              </div>
            ))}

          </div>

          {/* Cart summary displays the final payable amount */}
          <div className="cart-summary">
            <h2 className="grand-total">
              Total Amount: ₹{totalAmount}
            </h2>
          </div>
        </>
      )}

      {/* Displays the total amount separately */}
      <h1>The total Amount {totalAmount} </h1>

      {/* Generates a dynamic UPI payment QR code */}
      {/* value contains the UPI payment details:
          pa = UPI ID
          pn = Payee name
          am = Total payment amount
          cu = Currency (INR)
          toFixed(2) formats the amount to two decimal places */}
      <QRCode value = {`upi://pay?pa=9603395069-1@nyes&pn=AkkiStore&am=${totalAmount.toFixed(2)}&cu=INR`} />

      {/* Displays the UPI ID used for payment */}
      <p>UPI ID: 9603395069-1@nyes</p>
    </div>
  );
}

// Exporting Cart component so it can be imported and used in App.jsx
export default Cart;
