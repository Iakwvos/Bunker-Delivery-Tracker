import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, Box } from '@mui/material';
import { NavBar } from './components/NavBar';
import { DeliveryList } from './components/DeliveryList';
import { Map } from './components/Map';

const App: React.FC = () => {
  return (
    <Router>
      <CssBaseline />
      <Box sx={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        <NavBar />
        <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
          <Routes>
            <Route path="/" element={<DeliveryList />} />
            <Route path="/deliveries" element={<DeliveryList />} />
            <Route path="/map" element={<Map />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
};

export default App;
