import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import New Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductShop from './components/ProductShop';
import Cart from './components/Cart';
import Login from './components/Login';
import Footer from './components/Footer';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`Added ${product.name} to bag.`); 
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col justify-between">
        <Navbar cartCount={cart.length} />

        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <Categories />
              <ProductShop addToCart={addToCart} />
            </>
          } />

          <Route path="/cart" element={
            <Cart cart={cart} removeFromCart={removeFromCart} />
          } />

          <Route path="/login" element={<Login />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;