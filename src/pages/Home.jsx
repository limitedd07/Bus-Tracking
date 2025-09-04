import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <Container maxWidth="md" sx={{ textAlign: 'center', mt: 8 }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Welcome to the Bus Tracking System
      </Typography>
      <Typography variant="h5" color="text.secondary" paragraph>
        Select your role to continue.
      </Typography>
      <Box sx={{ mt: 4 }}>
        <Button variant="contained" color="primary" component={Link} to="/user" sx={{ m: 1 }}>
          User
        </Button>
        <Button variant="contained" color="secondary" component={Link} to="/conductor" sx={{ m: 1 }}>
          Conductor
        </Button>
        <Button variant="contained" color="success" component={Link} to="/authority" sx={{ m: 1 }}>
          Authority
        </Button>
      </Box>
    </Container>
  );
}

export default Home;
