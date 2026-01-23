import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Container } from '@mui/material';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

import { CartProvider } from './context/CartContext';
import NavBar from './components/NavBar';
import HomePage from './pages/Home';
import ProductDetailPage from './pages/ProductDetail';
import CartPage from './pages/Cart';
import CheckoutPage from './pages/Checkout';
import ConfirmationPage from './pages/Confirmation';
import UploadProducts from './admin/UploadProducts';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY || 'pk_test_tu_clave_publica');

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <NavBar />
        <Container sx={{ mt: 4, mb: 4 }}>
          <Elements stripe={stripePromise}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/confirmation" element={<ConfirmationPage />} />
              <Route path="/admin/upload-products" element={<UploadProducts />} />
            </Routes>
          </Elements>
        </Container>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;