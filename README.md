# 🏥 DocConnect — Teleconsultation Booking App

A cross-platform mobile app (Android & iOS) built with **React Native + Expo** for booking doctor appointments and teleconsultations.

## Features
- 🏠 Home screen with specialty browser & top-rated doctors
- 🔍 Doctor listing with real-time search & specialty filters
- 📅 Appointment booking: pick date, time slot & consultation type (Video / Clinic)
- ✅ Booking confirmation screen with animated success state
- 📋 Appointments history (persisted via AsyncStorage)
- 👤 Profile screen
- 📱 Fully responsive for Android & iOS

## Tech Stack
- React Native 0.73 + Expo ~50
- React Navigation v6 (Stack + Bottom Tabs)
- Axios (REST API ready)
- AsyncStorage (local persistence)
- Mock REST API (swap `src/api/mockData.js` with real backend)

## Getting Started

```bash
npm install
npx expo start
```

Scan QR code with **Expo Go** app (Android/iOS).

## Project Structure
```
src/
├── api/
│   └── mockData.js          # Mock data + API simulation
├── screens/
│   ├── HomeScreen.js        # Dashboard
│   ├── DoctorListScreen.js  # Browse & filter doctors
│   ├── BookingScreen.js     # Select date & time slot
│   ├── ConfirmScreen.js     # Booking confirmation
│   ├── AppointmentsScreen.js
│   └── ProfileScreen.js
App.js                       # Navigation root
```

## Connecting to a Real Backend
Replace the mock functions in `src/api/mockData.js`:
```js
export const fetchDoctors = (specialty) =>
  axios.get(`${BASE_URL}/doctors?specialty=${specialty}`).then(r => r.data);
```
