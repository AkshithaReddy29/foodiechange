import React from "react";
import { useSelector } from "react-redux";
import "./Orders.css";

function Orders() {
  const orders = useSelector((state) => state.cart.orders);

  return (
    <div className="orders-page">
      <h1>📦 My Orders</h1>
      <p>View your placed food orders here!</p>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No Orders Yet!</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        orders.map((order, index) => (
          <div className="order-card" key={index}>
            <h3>Order #{index + 1}</h3>
            <p>Date: {order.date}</p>

            {order.items.map((item) => (
              <div key={item.id}>
                <p>{item.name} × {item.quantity}</p>
                <p>₹{item.price * item.quantity}</p>
              </div>
            ))}

            <h3>Total: ₹{order.total}</h3>
            <p>Status: Order Placed ✅</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;