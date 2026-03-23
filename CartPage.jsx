import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import '../../styles/CartSidebar.css';
import '../../styles/CartPage.css';

function CartPage() {
  const { cartItems, updateQuantity, removeItem, totalPrice, totalItems, toggleCart } = useCart();

  return (
    <main className="cart-page">
      <div className="page-header">
        <Link to="/" className="back-link" onClick={toggleCart}>&larr; Continue Shopping</Link>
        <h1>Shopping Cart</h1>
      </div>

      {totalItems === 0 ? (
        <div className="empty-cart-page">
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything to your cart.</p>
          <Link to="/" className="shop-now-btn">Start Shopping</Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="quantity-controls">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >-</button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >+</button>
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div className="total">
              <span>Total ({totalItems} items):</span>
              <span className="total-price">${totalPrice.toFixed(2)}</span>
            </div>
            <button className="checkout-btn-large">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </main>
  );
}

export default CartPage;

