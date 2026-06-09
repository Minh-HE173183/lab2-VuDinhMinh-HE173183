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
    // TODO: THAY ĐỔI LINK ẢNH TẠI ĐÂY
    image: 'https://via.placeholder.com/300x300?text=White+Tshirt',
  },
  {
    id: 2,
    name: 'Slim Fit Jeans',
    price: 599000,
    status: 'In Stock',
    // TODO: THAY ĐỔI LINK ẢNH TẠI ĐÂY
    image: 'https://via.placeholder.com/300x300?text=Slim+Jeans',
  },
  {
    id: 3,
    name: 'Floral Summer Dress',
    price: 499000,
    status: 'Limited Stock',
    // TODO: THAY ĐỔI LINK ẢNH TẠI ĐÂY
    image: 'https://via.placeholder.com/300x300?text=Floral+Dress',
  },
  {
    id: 4,
    name: 'Leather Jacket',
    price: 1299000,
    status: 'In Stock',
    // TODO: THAY ĐỔI LINK ẢNH TẠI ĐÂY
    image: 'https://via.placeholder.com/300x300?text=Leather+Jacket',
  },
  {
    id: 5,
    name: 'Casual Blazer',
    price: 899000,
    status: 'In Stock',
    // TODO: THAY ĐỔI LINK ẢNH TẠI ĐÂY
    image: 'https://via.placeholder.com/300x300?text=Casual+Blazer',
  },
  {
    id: 6,
    name: 'Knit Sweater',
    price: 699000,
    status: 'In Stock',
    // TODO: THAY ĐỔI LINK ẢNH TẠI ĐÂY
    image: 'https://via.placeholder.com/300x300?text=Knit+Sweater',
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