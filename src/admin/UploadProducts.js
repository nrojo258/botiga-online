import React, { useState } from 'react';
import { 
  Container, 
  Button, 
  Typography, 
  Alert, 
  CircularProgress, 
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Chip
} from '@mui/material';
import { uploadProductsToFirestore, forceUploadProducts } from '../services/productsService';
import { products as mockProducts } from '../data/products';

const UploadProducts = () => {
  const [loading, setLoading] = useState(false);
  const [loadingForce, setLoadingForce] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [uploaded, setUploaded] = useState(false);

  const handleUpload = async () => {
    setLoading(true);
    setResult(null);
    setError(null);
    setUploaded(false);
    
    try {
      const success = await uploadProductsToFirestore();
      if (success) {
        setResult('Productos subidos correctamente.');
        setUploaded(true);
      } else {
        setResult('Los productos ya existen en Firestore.');
      }
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForceUpload = async () => {
    setLoadingForce(true);
    setResult(null);
    setError(null);
    
    try {
      const success = await forceUploadProducts();
      if (success) {
        setResult('Productos subidos forzadamente. Puede haber duplicados.');
        setUploaded(true);
      }
    } catch (err) {
      setError('Error en subida forzada: ' + err.message);
    } finally {
      setLoadingForce(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom color="primary">
          Panel de Administracion - Subir Productos
        </Typography>
        
        <Typography variant="body1" paragraph sx={{ mb: 3 }}>
          Sube los productos mock a Firestore.
        </Typography>
        
        <Paper variant="outlined" sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Productos a subir ({mockProducts.length}):
          </Typography>
          <List>
            {mockProducts.map((product, index) => (
              <React.Fragment key={product.id}>
                <ListItem alignItems="flex-start">
                  <ListItemAvatar>
                    <Avatar 
                      src={product.image} 
                      alt={product.name}
                      variant="rounded"
                      sx={{ width: 60, height: 60, mr: 2 }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {product.name}
                        </Typography>
                        <Typography variant="h6" color="primary">
                          {product.price.toFixed(2)}€
                        </Typography>
                      </Box>
                    }
                    secondary={
                      <>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {product.description}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                          <Chip 
                            label={product.category} 
                            size="small" 
                            color="secondary" 
                            variant="outlined"
                          />
                          <Typography variant="caption" color="text.secondary">
                            Stock: {product.stock}
                          </Typography>
                        </Box>
                      </>
                    }
                  />
                </ListItem>
                {index < mockProducts.length - 1 && <Divider variant="inset" component="li" />}
              </React.Fragment>
            ))}
          </List>
        </Paper>
        
        <Box sx={{ my: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button 
            variant="contained" 
            color="primary" 
            onClick={handleUpload}
            disabled={loading || loadingForce}
            sx={{ minWidth: '200px' }}
            size="large"
          >
            {loading ? (
              <>
                <CircularProgress size={24} sx={{ mr: 1 }} />
                Subiendo...
              </>
            ) : 'Subir Productos'}
          </Button>
          
          <Button 
            variant="contained" 
            color="warning" 
            onClick={handleForceUpload}
            disabled={loading || loadingForce}
            sx={{ minWidth: '200px' }}
          >
            {loadingForce ? (
              <>
                <CircularProgress size={24} sx={{ mr: 1 }} />
                Forzando...
              </>
            ) : 'Forzar Subida'}
          </Button>
          
          <Button 
            variant="outlined" 
            color="secondary"
            href="/"
            sx={{ minWidth: '150px' }}
          >
            Volver a la tienda
          </Button>
        </Box>
        
        {result && (
          <Alert 
            severity={uploaded ? "success" : "info"} 
            sx={{ mt: 2 }}
          >
            {result}
          </Alert>
        )}
        
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
        
        <Box sx={{ mt: 4, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Nota: Para ver los productos en la tienda principal, asegurate de que USE_FIREBASE = true en productsService.js
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default UploadProducts;