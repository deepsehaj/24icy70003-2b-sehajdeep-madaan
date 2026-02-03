import { useState } from 'react';
import './App.css';

function App() {
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 129.99,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 2,
      name: 'Cotton T-Shirt',
      price: 24.99,
      category: 'clothing',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 3,
      name: 'Bluetooth Speaker',
      price: 89.99,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 4,
      name: 'Denim Jeans',
      price: 59.99,
      category: 'clothing',
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f6f79?auto=format&fit=crop&q=80&w=800',
    },
  ];

  const [filter, setFilter] = useState('All Products');

  const filteredProducts =
    filter === 'All Products'
      ? products
      : products.filter((p) => p.category === filter.toLowerCase());

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  return (
    <div className="app-container">
      <h1>Product Filter</h1>

      <div className="filter-section">
        <label htmlFor="category-filter">Filter by:</label>
        <select
          id="category-filter"
          value={filter}
          onChange={handleFilterChange}
        >
          <option>All Products</option>
          <option>Electronics</option>
          <option>Clothing</option>
        </select>
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <h3>{product.name}</h3>
            <p className="price">${product.price.toFixed(2)}</p>
            <span className={`category-pill ${product.category}`}>
              {product.category}
            </span>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="no-results">No products found in this category.</p>
      )}
    </div>
  );
}

export default App;