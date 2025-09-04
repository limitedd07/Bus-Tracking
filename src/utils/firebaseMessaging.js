import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { database } from '../firebase';
import { ref, set } from 'firebase/database';

export const requestForToken = async (userId) => {
  const messaging = getMessaging();
  try {
    const currentToken = await getToken(messaging, { vapidKey: '<YOUR_VAPID_KEY>' });
    if (currentToken) {
      console.log('current token for client: ', currentToken);
      // Save the token to the database
      const userTokenRef = ref(database, `userTokens/${userId}`);
      await set(userTokenRef, { token: currentToken });
    } else {
      // Show permission request UI
      console.log('No registration token available. Request permission to generate one.');
    }
  } catch (err) {
    console.log('An error occurred while retrieving token. ', err);
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    const messaging = getMessaging();
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
