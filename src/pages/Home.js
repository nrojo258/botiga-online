import React, { useState, useEffect } from 'react';
import { Container, Typography, Alert } from '@mui/material';
import { getProducts } from '../services/productsService';
import ProductList from '../components/ProductList';
import { LoadingSkeleton } from '../components/Loading';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const productsData = await getProducts();
        setProducts(productsData);
        setError(null);
      } catch (err) {
        setError("No s'han pogut carregar els productes. Intenta-ho de nou més tard.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Catàleg de Productes
      </Typography>
      {loading && <LoadingSkeleton />}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && <ProductList products={products} />}
    </Container>
  );
};

export default HomePage;
