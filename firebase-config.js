// Firebase (Compat) - إعدادات مشروعك
// ملاحظة: هذا الملف يُستخدم في جميع الصفحات.
const firebaseConfig = {
  apiKey: "AIzaSyD33DgOX1pygN5YtnwDS6i2qL9Npo5nQGk",
  authDomain: "joodkids-cc621.firebaseapp.com",
  projectId: "joodkids-cc621",
  storageBucket: "joodkids-cc621.firebasestorage.app",
  messagingSenderId: "912175230101",
  appId: "1:912175230101:web:b4f18fce627d430d4aff9c"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth ? firebase.auth() : null;
const storage = firebase.storage ? firebase.storage() : null;
