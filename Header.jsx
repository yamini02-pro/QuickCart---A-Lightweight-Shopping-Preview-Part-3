import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { products } from '../data/products';
import '../styles/Header.css';

function Header() {
  const { totalItems, toggleCart } = useCart();
  const uniqueCategories = [...new Set(products.map(p => p.category))];

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-content">
          <h1 className="header-title">QuickCart</h1>
          <p className="header-subtitle">Your shopping destination</p>
        </div>
        <nav className="main-nav">
          <Link to="/" className="nav-link">Home</Link>
          {uniqueCategories.map(category => (
            <Link 
              to={`/category/${category}`} 
              key={category}
              className="nav-link"
            >
              {category}
            </Link>
          ))}
          <Link to="/cart" className="nav-link cart-nav">Cart ({totalItems})</Link>
        </nav>
      </div>
      <button className="cart-toggle-btn" onClick={toggleCart}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1"/>
          <circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
      </button>
    </header>
  );
}

export default Header;
