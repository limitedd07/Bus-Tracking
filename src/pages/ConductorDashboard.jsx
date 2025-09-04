import React, { useState } from 'react';
import { Button, Container, Typography } from '@mui/material';
import { database } from '../firebase';
import { ref, set } from 'firebase/database';

function ConductorDashboard() {
  const [busId] = useState('bus123'); // In a real app, this would be dynamic

  const handleUpdate = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        set(ref(database, 'buses/' + busId), {
          latitude,
          longitude,
          timestamp: Date.now(),
        })
          .then(() => alert('Location updated!'))
          .catch((error) => alert(error.message));
      });
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Conductor Dashboard
      </Typography>
      <Button variant="contained" color="primary" onClick={handleUpdate}>
        Update Bus Location
      </Button>
    </Container>
  );
}

export default ConductorDashboard;