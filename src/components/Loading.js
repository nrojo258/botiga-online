import React from 'react';
import { Box, CircularProgress, Grid, Skeleton } from '@mui/material';

export const LoadingSkeleton = () => {
  return (
    <Grid container spacing={4}>
      {Array.from(new Array(8)).map((item, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
          <Skeleton variant="rectangular" height={200} />
          <Skeleton />
          <Skeleton width="60%" />
        </Grid>
      ))}
    </Grid>
  );
};

export const LoadingSpinner = () => {
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
            <CircularProgress />
        </Box>
    );
}
