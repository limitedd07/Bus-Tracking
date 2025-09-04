# Real-Time Bus Tracking Web App

## Core Problem

Tier-2 cities lack real-time tracking of buses which leads to delays, overcrowding, and low reliability. This often causes people to shift to private vehicles, which in turn increases traffic and pollution.

## Solution

A web app with 3 dashboards (User, Conductor, Authority), enabling:

*   Live bus tracking
*   ETA & seat availability
*   Carbon savings & coupons
*   Low-bandwidth optimization

## Phase 1: MVP

### User Dashboard

*   Login/Signup (Firebase Auth).
*   Map View (LeafletJS) → show bus route & live bus location.
*   ETA at each stop (Node.js calculates, stored in Firebase).
*   Seat Availability (Live) → real-time updates from conductor.
*   Carbon Savings Counter → CO2 saved by choosing bus.
*   Coupons → reward users for eco-friendly travel.

### Conductor Dashboard

*   Login → Conductor role.
*   Update seats (+/- buttons) → reflects live.
*   Optionally update bus location manually (if GPS unavailable).

### Authority Dashboard

*   Login → Authority role.
*   See all buses on map.
*   Daily analytics: passengers, seat occupancy, CO2 saved, coupons issued.

## Phase 2: Advanced Features

### AI + Smart Features

*   AI Demand Prediction → predict passenger load at stops using past data.
*   Heatmap Visualization → busiest stops/routes.

### Engagement & Gamification

*   Eco-Leaderboard → top users saving most CO2.
*   Badges & Rewards → gamify eco-friendly travel.

### Safety & Inclusivity

*   Emergency Panic Button → alerts authority with bus location.
*   Multilingual + Voice Support → local language announcements.

### Smart Ticketing

*   Offline QR Ticketing → book seat & show QR to conductor.
*   UPI Payment Integration → book tickets/pay fare online.

### Notifications

*   **Push Notifications (Firebase Cloud Messaging - FCM):**
    *   **User Permission:** The application will prompt the user to grant permission to receive push notifications.
    *   **Service Worker:** A service worker will be implemented to handle background notifications, allowing users to receive alerts even when the app is not in the foreground.
    *   **Notification Triggers:**
        *   **Bus Arriving:** Users can choose to be notified when a bus is a specified time (e.g., 5 minutes) away from their selected stop.
        *   **Bus Full:** If a bus is at full capacity, a notification can be sent to users downstream on the route, suggesting they wait for the next bus.
        *   **Delays & Service Alerts:** The authority can send out broadcast notifications about significant delays, route changes, or other service disruptions.

## Implementation Plan

1.  **Firebase Setup**: Configure Firebase for authentication and database.
2.  **Dependency Installation**: Install necessary packages like `react-router-dom`, `leaflet`, `react-leaflet`, and a component library.
3.  **Project Structure**: Create folders for pages and components.
4.  **Routing**: Set up routing for different dashboards.
5.  **User Dashboard**: Build the initial User Dashboard with a map view.
6.  **Styling**: Use Material-UI for a clean and modern look.
7.  **Push Notifications**:
    *   Set up Firebase Cloud Messaging in the Firebase console.
    *   Create a `firebase-messaging-sw.js` service worker file.
    *   Implement logic to request user permission for notifications.
    *   Write functions to get the device token and send it to the server (or store in Firestore).
    *   Create a component or utility to handle incoming notifications and display them to the user.
