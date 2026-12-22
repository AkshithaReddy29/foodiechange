
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "./CartSlice";
import "./App.css";
import { toast } from "react-toastify";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <div className="cart-header">
        <h1 className="cart-heading">
          🛒 Selected Items
        </h1>

        {cartItems.length > 0 && (
          <button
            className="clear-cart-btn"
            onClick={() => {
              dispatch(clearCart());
              toast.warning("Cart cleared successfully!");
            }}
          >
            🗑 Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
        </div>
      ) : (
        <>
          <div className="cart-container">

            {cartItems.map((item) => (
              <div className="cart-card" key={item.id || item.name}>

                <h2>{item.name}</h2>

                <p className="cart-price">
                  Price: ₹{item.price}
                </p>

                <div className="quantity-controls">

                  <button
                    className="quantity-btn decrement-btn"
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                  >
                    −
                  </button>

                  <span className="quantity">
                    {item.quantity}
                  </span>

                  <button
                    className="quantity-btn increment-btn"
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                  >
                    +
                  </button>

                </div>

                <h3 className="item-total">
                  Subtotal: ₹{item.price * item.quantity}
                </h3>

                <button
                  className="remove-btn"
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

          <div className="cart-summary">
            <h2 className="grand-total">
              Total Amount: ₹{totalAmount}
            </h2>
          </div>
        </>
      )}

    </div>
  );
}

export default Cart;
