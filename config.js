// ค่าเชื่อมต่อ Firebase ของ TeamHub (ค่า web config นี้เปิดเผยได้ ความปลอดภัยอยู่ที่ firestore.rules)
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBNzakOW4XNRvULX08KmUILKjpE_-z8oIE",
  authDomain: "teamhub-c1c81.firebaseapp.com",
  projectId: "teamhub-c1c81",
  storageBucket: "teamhub-c1c81.firebasestorage.app",
  messagingSenderId: "251366983760",
  appId: "1:251366983760:web:8240250a400f6231d5a955"
};

// Web Push key (Firebase console → Project settings → Cloud Messaging → Web Push certificates). Public value, safe to publish.
window.VAPID_KEY = "BAh3SlYx0tUautpLx2SebSR2b1W95q2qbRIBW3sB254s1Fb9Xe2xStqPaXV3EfRbYv1rGXGX4AH50EWiZ15M3Tw";
