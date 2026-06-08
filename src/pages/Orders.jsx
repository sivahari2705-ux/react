import { useContext } from "react";
import { CartContext } from "../CartContext";
import { AuthContext } from "../AuthContext";
import "../styles/Orders.css";

function Orders() {
  const { orders, updateOrderStatus } = useContext(CartContext);
  const { role, username } = useContext(AuthContext);

  const isAdmin = role === "admin";
  const displayedOrders = isAdmin ? orders : orders.filter((order) => order.username === username);

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  return (
    <section className="page-panel orders-page">
      <div className="orders-header">
        <h2>{isAdmin ? "All Orders" : "My Orders"}</h2>
        <p>{isAdmin ? "Manage all customer orders" : "View your order history"}</p>
      </div>

      {displayedOrders.length === 0 ? (
        <div className="empty-orders">
          <p>{isAdmin ? "No orders yet" : "You haven't placed any orders yet"}</p>
        </div>
      ) : (
        <div className="orders-list">
          {displayedOrders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order.id}</h3>
                  {isAdmin && <p className="order-customer">Customer: {order.username}</p>}
                  <p className="order-date">Date: {order.createdAt}</p>
                </div>

                <div className="order-status">
                  {isAdmin ? (
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`status-select status-${order.status}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  ) : (
                    <span className={`status-badge status-${order.status}`}>{order.status.toUpperCase()}</span>
                  )}
                </div>
              </div>

              <div className="order-items">
                <h4>Items:</h4>
                <ul>
                  {order.items.map((item) => (
                    <li key={item.id}>
                      {item.name || item.title} x {item.quantity} = $
                      {(item.price * item.quantity).toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-footer">
                <div className="order-total">
                  <strong>Total: ${order.total.toFixed(2)}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;
