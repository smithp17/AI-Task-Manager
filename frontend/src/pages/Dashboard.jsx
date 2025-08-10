import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
} from '@mui/material';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h3" gutterBottom>
          🎉 Welcome to Your Dashboard!
        </Typography>
        <Typography variant="h5" color="primary" gutterBottom>
          Hello, {user?.username}!
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          You have successfully logged in to the AI Task Manager.
        </Typography>
        <Box sx={{ mb: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Email: {user?.email}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            User ID: {user?.id}
          </Typography>
        </Box>
        
        {/* Temporary logout button */}
        <Button 
          variant="outlined" 
          color="error" 
          onClick={logout}
          sx={{ mt: 2 }}
        >
          Force Logout & Clear Auth
        </Button>
      </Paper>
    </Container>
  );
};

export default Dashboard;