import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductList from './ProductList';
import '../styles/ProductList.css';
import '../styles/HomePage.css';

function CategoryPage() {
  const { category } = useParams();
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const lowerCategory = category?.toLowerCase();
    const filtered = products.filter(p => p.category.toLowerCase() === lowerCategory);
    setFilteredProducts(filtered);
  }, [category]);

  if (!category) {
    return <div>Category not found</div>;
  }

  const uniqueCategories = [...new Set(products.map(p => p.category))];

  return (
    <main className="category-page">
      <div className="page-header">
        <Link to="/" className="back-link">&larr; All Products</Link>
        <h1>{category}</h1>
        <p className="result-count">{filteredProducts.length} products</p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No products in this category</h3>
          <p>Check back later for new arrivals.</p>
          <Link to="/" className="back-home">Browse all products</Link>
        </div>
      ) : (
        <>
          <div className="category-nav">
            <Link to="/" className="category-link">All</Link>
            {uniqueCategories.map(cat => (
              <Link 
                to={`/category/${cat}`} 
                key={cat}
                className={`category-link ${cat === category ? 'active' : ''}`}
              >
                {cat}
              </Link>
            ))}
          </div>
          <ProductList products={filteredProducts} />
        </>
      )}
    </main>
  );
}

export default CategoryPage;

