import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Container, Typography, Grid, Paper, Box, TextField, Button, Alert } from '@mui/material';
import { useCart } from '../context/CartContext';
import { useNavigate, Navigate } from 'react-router-dom';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const CheckoutPage = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const shippingCost = 5.00;
  const total = getTotalPrice() + shippingCost;

  const onSubmit = async (data) => {
    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);
    setError(null);

    const cardElement = elements.getElement(CardElement);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Pagament simulat amb èxit!');
      
      const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();
      const orderData = {
        ...data,
        items: cartItems,
        total: total,
        orderId: orderId,
      };

      clearCart();
      navigate('/confirmation', { state: { order: orderData } });

    } catch (stripeError) {
      setError(stripeError.message);
      setProcessing(false);
    }
  };

  if (cartItems.length === 0) {
    return <Navigate to="/" />;
  }

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Finalitzar Compra
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Dades Personals</Typography>
              <TextField
                label="Nom complet"
                fullWidth
                margin="normal"
                {...register('fullName', { required: 'El nom és obligatori' })}
                error={!!errors.fullName}
                helperText={errors.fullName?.message}
              />
              <TextField
                label="Email"
                type="email"
                fullWidth
                margin="normal"
                {...register('email', { required: 'L\'email és obligatori' })}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
              <TextField
                label="Telèfon"
                fullWidth
                margin="normal"
                {...register('phone', { required: 'El telèfon és obligatori' })}
                error={!!errors.phone}
                helperText={errors.phone?.message}
              />
              <TextField
                label="Adreça de lliurament"
                fullWidth
                margin="normal"
                {...register('address', { required: 'L\'adreça és obligatòria' })}
                error={!!errors.address}
                helperText={errors.address?.message}
              />
               <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>Dades de Pagament</Typography>
               <Box sx={{ p: 2, border: '1px solid #ddd', borderRadius: '4px' }}>
                <CardElement options={{ style: { base: { fontSize: '16px' }}}} />
               </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Resum de la Comanda</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>{cartItems.length} articles</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Subtotal:</Typography>
                <Typography>{getTotalPrice().toFixed(2)}€</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography>Enviament:</Typography>
                <Typography>{shippingCost.toFixed(2)}€</Typography>
              </Box>
              <hr />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, mb: 3 }}>
                <Typography variant="h5">Total:</Typography>
                <Typography variant="h5">{total.toFixed(2)}€</Typography>
              </Box>
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
              <Button 
                type="submit" 
                variant="contained" 
                size="large" 
                fullWidth
                disabled={processing || !stripe}
              >
                {processing ? 'Processant...' : 'Confirmar Pagament'}
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </form>
    </Container>
  );
};

export default CheckoutPage;
