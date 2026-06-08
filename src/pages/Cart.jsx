import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../CartContext";
import { AuthContext } from "../AuthContext";
import "../styles/Cart.css";

function Cart() {
  const { cart, removeFromCart, clearCart, placeOrder, addToCart } = useContext(CartContext);
  const { username } = useContext(AuthContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }
    placeOrder(username);
    alert("Order placed successfully!");
    navigate("/orders");
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      // For now, remove and re-add with new quantity
      removeFromCart(productId);
      const item = cart.find((item) => item.id === productId);
      if (item) {
        addToCart({ ...item, quantity: 0 }, newQuantity);
      }
    }
  };

  return (
    <section className="page-panel cart-page">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <p>Review your items and proceed to checkout</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button onClick={() => navigate("/products")} className="btn-continue-shopping">
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <h4>{item.name || item.title}</h4>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="item-quantity">
                  <label>Qty:</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity || 1}
                    onChange={(e) =>
                      handleQuantityChange(item.id, parseInt(e.target.value) || 1)
                    }
                  />
                </div>
                <div className="item-subtotal">
                  <p>${(item.price * (item.quantity || 1)).toFixed(2)}</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="btn-remove"
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row total-row">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="cart-actions">
            <button onClick={clearCart} className="btn-clear-cart">
              Clear Cart
            </button>
            <button onClick={() => navigate("/products")} className="btn-continue-shopping">
              Continue Shopping
            </button>
            <button onClick={handleCheckout} className="btn-checkout">
              Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
