import React from "react"; // Imports the React library.
import { useSelector } from "react-redux"; // Imports useSelector to access data from the Redux store.
import "./Orders.css"; // Imports CSS styles for the Orders page.

function Orders() { // Defines the Orders component.
  // Gets the list of placed orders from the Redux store.
  const orders = useSelector((state) => state.cart.orders);

  return (
    // Main container of the Orders page.
    <div className="orders-page">
      <h1>📦 My Orders</h1>
      <p>View your placed food orders here!</p>

      {/* Checks whether the orders array is empty or contains orders. */}
      {orders.length === 0 ? (
        // Displays this section when there are no orders.
        <div className="empty-orders">
          <h2>No Orders Yet!</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        // Displays all placed orders using the map() method.
        orders.map((order, index) => (
          // Creates a separate card for each order.
          <div className="order-card" key={index}>
            {/* Displays the order number. */}
            <h3>Order #{index + 1}</h3>

            {/* Displays the date and time when the order was placed. */}
            <p>Date: {order.date}</p>

            {/* Displays all food items included in this order. */}
            {order.items.map((item) => (
              // Creates a section for each food item using its ID as the key.
              <div key={item.id}>
                {/* Displays the food name and quantity. */}
                <p>{item.name} × {item.quantity}</p>

                {/* Calculates and displays the subtotal for this food item. */}
                <p>₹{item.price * item.quantity}</p>
              </div>
            ))}

            {/* Displays the total amount of the order. */}
            <h3>Total: ₹{order.total}</h3>

            {/* Displays the current order status. */}
            <p>Status: Order Placed ✅</p>
          </div>
        ))
      )}
    </div>
  );
}

// Exports the Orders component so it can be used in other files.
export default Orders;