import React from 'react';
import { Grid, Card, CardMedia, CardContent, CardActions, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <Grid item xs={12} sm={6} md={4} lg={3}>
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardMedia
          component="img"
          height="200"
          image={product.image}
          alt={product.name}
          sx={{ objectFit: 'contain', pt: 1 }}
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography 
            gutterBottom 
            variant="h6" 
            component={Link} 
            to={`/product/${product.id}`}
            sx={{ textDecoration: 'none', color: 'text.primary' }}
          >
            {product.name}
          </Typography>
          <Typography variant="h5" color="text.secondary">
            {product.price.toFixed(2)}€
          </Typography>
        </CardContent>
        <CardActions>
          <Button 
            size="small" 
            variant="contained" 
            onClick={() => addToCart(product)}
          >
            Afegir al carret
          </Button>
        </CardActions>
      </Card>
    </Grid>
  );
};

export default ProductCard;
