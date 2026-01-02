
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyCbjITpAZBfA-NItVOX6Hc3AJlet6EKk7E",
  authDomain: "eladwya-92754604-eb321.firebaseapp.com",
  projectId: "eladwya-92754604-eb321",
  storageBucket: "eladwya-92754604-eb321.firebasestorage.app",
  messagingSenderId: "319834803886",
  appId: "1:319834803886:web:6a71f628e1a20d01c5a73f"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// معالجة الرسائل عندما يكون التطبيق مغلقاً أو في الخلفية
messaging.onBackgroundMessage((payload) => {
  console.log('[sw.js] Background message received ', payload);
  
  const notificationTitle = payload.notification.title || "تذكير صحتي 💊";
  const notificationOptions = {
    body: payload.notification.body || "حان موعد أدويتك، افتح التطبيق للمراجعة.",
    icon: 'https://cdn-icons-png.flaticon.com/512/883/883356.png',
    badge: 'https://cdn-icons-png.flaticon.com/512/883/883356.png',
    tag: payload.data?.medId || 'medication-reminder',
    renotify: true,
    data: payload.data,
    vibrate: [200, 100, 200]
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

// التعامل مع الضغط على الإشعار
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // إذا كان التطبيق مفتوحاً بالفعل، قم بالتركيز عليه
      for (const client of clientList) {
        if (client.url === '/' && 'focus' in client) return client.focus();
      }
      // إذا لم يكن مفتوحاً، قم بفتحه
      if (clients.openWindow) return clients.openWindow('/');
    })
  );
});
