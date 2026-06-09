import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import { Container } from 'react-bootstrap';

const productData = [
  {
    id: 1,
    name: 'Classic White T-Shirt',
    price: 299000,
    status: 'In Stock',
    image: '',
  },
  {
    id: 2,
    name: 'Slim Fit Jeans',
    price: 599000,
    status: 'In Stock',
    image: '',
  },
  {
    id: 3,
    name: 'Floral Summer Dress',
    price: 499000,
    status: 'Limited Stock',
    image: '',
  },
  {
    id: 4,
    name: 'Leather Jacket',
    price: 1299000,
    status: 'In Stock',
    image: '',
  },
  {
    id: 5,
    name: 'Casual Blazer',
    price: 899000,
    status: 'In Stock',
    image: '',
  },
  {
    id: 6,
    name: 'Knit Sweater',
    price: 699000,
    status: 'In Stock',
    image: '',
  },
];

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (product) => {
    setCartCount((prevCount) => prevCount + 1);
  };

  return (
    <div>
      <Header cartCount={cartCount} />
      <Banner />
      <ProductList products={productData} onAddToCart={handleAddToCart} />
      <Footer />
    </div>
  );
}

export default App;