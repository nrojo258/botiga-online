import React from 'react';
import { AppBar, Toolbar, Typography, Badge, IconButton, Box } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const NavBar = () => {
  const { getCartCount } = useCart();

  return (
    <AppBar position="sticky" sx={{ mb: 4 }}>
      <Toolbar>
        <Typography 
          variant="h6" 
          component={Link} 
          to="/" 
          sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}
        >
          React Store
        </Typography>
        
        <Box>
          <Typography 
            component={Link} 
            to="/" 
            sx={{ mr: 2, textDecoration: 'none', color: 'inherit' }}
          >
            Inici
          </Typography>

          <IconButton component={Link} to="/cart" color="inherit">
            <Badge badgeContent={getCartCount()} color="error">
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
