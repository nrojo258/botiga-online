import React from 'react';
import { Container, Typography, Button, Grid, Paper, IconButton, Box, Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import { Delete as DeleteIcon, Add as AddIcon, Remove as RemoveIcon } from '@mui/icons-material';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const shippingCost = cartItems.length > 0 ? 5.00 : 0;
  const total = getTotalPrice() + shippingCost;

  if (cartItems.length === 0) {
    return (
      <Container>
        <Alert severity="info" sx={{ mt: 2, mb: 2 }}>
          El teu carret està buit.
        </Alert>
        <Button component={Link} to="/" variant="contained">
          Torna a la botiga
        </Button>
      </Container>
    );
  }

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        El Meu Carret
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          {cartItems.map((item) => (
            <Paper key={item.id} sx={{ p: 2, mb: 2, display: 'flex', alignItems: 'center' }}>
              <img src={item.image} alt={item.name} width="80" style={{ marginRight: '16px' }} />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6">{item.name}</Typography>
                <Typography color="text.secondary">{(item.price * item.quantity).toFixed(2)}€</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <IconButton onClick={() => updateQuantity(item.id, item.quantity - 1)} size="small">
                  <RemoveIcon />
                </IconButton>
                <Typography sx={{ mx: 2 }}>{item.quantity}</Typography>
                <IconButton onClick={() => updateQuantity(item.id, item.quantity + 1)} size="small">
                  <AddIcon />
                </IconButton>
              </Box>
              <IconButton onClick={() => removeFromCart(item.id)} color="error" sx={{ ml: 2 }}>
                <DeleteIcon />
              </IconButton>
            </Paper>
          ))}
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Resum de la Comanda</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography>Subtotal:</Typography>
              <Typography>{getTotalPrice().toFixed(2)}€</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography>Enviament:</Typography>
              <Typography>{shippingCost.toFixed(2)}€</Typography>
            </Box>
            <hr />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, mb: 2 }}>
              <Typography variant="h5">Total:</Typography>
              <Typography variant="h5">{total.toFixed(2)}€</Typography>
            </Box>
            <Button
              component={Link}
              to="/checkout"
              variant="contained"
              color="primary"
              fullWidth
              disabled={cartItems.length === 0}
            >
              Finalitzar Compra
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CartPage;
