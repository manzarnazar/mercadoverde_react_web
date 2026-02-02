importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js"
);
// // Initialize the Firebase app in the service worker by passing the generated config
const firebaseConfig = {
  apiKey: "AIzaSyBv2m2kqhIGAKbRqmkE-BMp4Z6s_tQb1no",
  authDomain: "mercado-verde-971b5.firebaseapp.com",
  databaseURL: "https://mercado-verde-971b5-default-rtdb.firebaseio.com",
  projectId: "mercado-verde-971b5",
  storageBucket: "mercado-verde-971b5.firebasestorage.app",
  messagingSenderId: "1097619108132",
  appId: "1:1097619108132:web:d489314d3ece4e94b3c3b1",
  measurementId: "G-Y9MXFF4QE1"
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
