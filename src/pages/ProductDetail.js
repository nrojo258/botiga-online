import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Grid, Typography, Button, Box, TextField, Alert } from '@mui/material';
import { getProductById } from '../services/productsService';
import { useCart } from '../context/CartContext';
import { LoadingSpinner } from '../components/Loading';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const productData = await getProductById(id);
        setProduct(productData);
        setError(null);
      } catch (err) {
        setError("No s'ha pogut trobar el producte.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (value > 0) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      navigate('/cart');
    }
  };
  
  if (loading) return <LoadingSpinner />;
  if (error) return <Container><Alert severity="error">{error}</Alert></Container>;
  if (!product) return null;

  return (
    <Container>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <img src={product.image} alt={product.name} style={{ maxWidth: '100%', height: 'auto' }} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h4" component="h1" gutterBottom>
            {product.name}
          </Typography>
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          <Typography variant="h5" gutterBottom>
            {product.price.toFixed(2)}€
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', my: 2 }}>
            <Typography sx={{ mr: 2 }}>Quantitat:</Typography>
            <TextField
              type="number"
              value={quantity}
              onChange={handleQuantityChange}
              inputProps={{ min: 1, style: { width: '60px' } }}
              size="small"
            />
          </Box>
          <Button variant="contained" size="large" onClick={handleAddToCart}>
            Afegir al carret
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductDetailPage;
