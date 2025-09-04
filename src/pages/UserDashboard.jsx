import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { database } from '../firebase';
import { ref, onValue } from 'firebase/database';
import { requestForToken, onMessageListener } from '../utils/firebaseMessaging';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function UserDashboard() {
  const [busLocations, setBusLocations] = useState({});
  const [notification, setNotification] = useState({ title: '', body: '' });

  useEffect(() => {
    // A placeholder userId, you should replace this with the actual logged-in user's ID
    const userId = 'user123'; 
    requestForToken(userId);

    onMessageListener()
      .then((payload) => {
        setNotification({
          title: payload.notification.title,
          body: payload.notification.body,
        });
        console.log(payload);
      })
      .catch((err) => console.log('failed: ', err));

    const busesRef = ref(database, 'buses');
    onValue(busesRef, (snapshot) => {
      const data = snapshot.val();
      setBusLocations(data || {});
    });
  }, []);

  return (
    <div>
      {notification?.title && (
        <div>
          <h1>{notification.title}</h1>
          <p>{notification.body}</p>
        </div>
      )}
      <MapContainer center={[51.505, -0.09]} zoom={10} style={{ height: 'calc(100vh - 64px)', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {Object.keys(busLocations).map((busId) => {
          const bus = busLocations[busId];
          return (
            <Marker key={busId} position={[bus.latitude, bus.longitude]}>
              <Popup>
                {busId} <br /> Last updated: {new Date(bus.timestamp).toLocaleTimeString()}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

export default UserDashboard;