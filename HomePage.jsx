import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductList from './ProductList';
import '../styles/ProductList.css';
import '../styles/HomePage.css';

function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const uniqueCategories = [...new Set(products.map(p => p.category))];

  return (
    <main className="home-page">
      <div className="page-header">
        <h1>All Products</h1>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="clear-search">
              &times;
            </button>
          )}
        </div>
        <p className="result-count">{filteredProducts.length} results</p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No products found</h3>
          <p>Try adjusting your search terms.</p>
        </div>
      ) : (
        <>
          <div className="category-nav">
            <Link to="/" className="category-link active">All</Link>
            {uniqueCategories.map(category => (
              <Link 
                to={`/category/${category}`} 
                key={category}
                className="category-link"
              >
                {category}
              </Link>
            ))}
          </div>
          <ProductList products={filteredProducts} />
        </>
      )}
    </main>
  );
}

export default HomePage;

