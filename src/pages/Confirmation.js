import React from 'react';
import { useLocation, Link as RouterLink, Navigate } from 'react-router-dom';
import { Container, Typography, Box, Button, Paper } from '@mui/material';

const ConfirmationPage = () => {
  const { state } = useLocation();

  if (!state || !state.order) {
    return <Navigate to="/" />;
  }

  const { order } = state;

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 4, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom color="primary">
          Gràcies per la teva compra!
        </Typography>
        <Typography variant="body1" paragraph>
          La teva comanda s'ha processat amb èxit.
        </Typography>
        <Box sx={{ my: 3, p: 2, border: '1px dashed grey', textAlign: 'left' }}>
          <Typography variant="h6">Resum de la Comanda</Typography>
          <Typography><strong>Número de comanda:</strong> {order.orderId}</Typography>
          <Typography><strong>Nom:</strong> {order.fullName}</Typography>
          <Typography><strong>Total:</strong> {order.total.toFixed(2)}€</Typography>
        </Box>
        <Button component={RouterLink} to="/" variant="contained">
          Tornar a la botiga
        </Button>
      </Paper>
    </Container>
  );
};

export default ConfirmationPage;
