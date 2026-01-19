importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js"
);
// // Initialize the Firebase app in the service worker by passing the generated config
const firebaseConfig = {
  apiKey: "AIzaSyAxAdlAJ5DB0CG-257qBUdaOzgJj2M3T1M",
  authDomain: "abastos-app.firebaseapp.com",
  projectId: "abastos-app",
  storageBucket: "abastos-app.firebasestorage.app",
  messagingSenderId: "329776474866",
  appId: "1:329776474866:web:2d0a09f52ed1eda4c83e6b",
  measurementId: "G-LGMMR2B7FT"
};

firebase?.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase?.messaging();

messaging.onBackgroundMessage(function (payload) {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
