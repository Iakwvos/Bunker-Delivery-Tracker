import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export const NavBar: React.FC = () => {
  return (
    <AppBar position="static" elevation={0}>
      <Toolbar>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{
            textDecoration: 'none',
            color: 'inherit',
            flexGrow: 1,
            fontWeight: 'bold'
          }}
        >
          Bunker Delivery Tracker
        </Typography>
        <Box>
          <Button
            color="inherit"
            component={RouterLink}
            to="/deliveries"
            sx={{ fontWeight: 'bold' }}
          >
            Deliveries
          </Button>
          <Button
            color="inherit"
            component={RouterLink}
            to="/map"
            sx={{ fontWeight: 'bold' }}
          >
            Map
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}; 