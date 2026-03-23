import { useCart } from '../../contexts/CartContext'
import ProductCard from './ProductCard'
import { products } from '../data/products'
import '../styles/ProductList.css'

function ProductList({ products }) {
  return (
    <main className="product-list-container">
      <div className="product-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
          />
        ))}
      </div>
    </main>
  )
}

export default ProductList
