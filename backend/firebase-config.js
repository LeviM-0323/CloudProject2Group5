import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  // Paste the configuration from YOUR Firebase web app here. Firebase database access is controlled by firebase rules.
  apiKey: "AIzaSyD1nOC4BN5X3xPJU-gCHcURqvWBvC240vU",
  authDomain: "cloudproject2-8cf6b.firebaseapp.com",
  databaseURL: "https://cloudproject2-8cf6b-default-rtdb.firebaseio.com",
  projectId: "cloudproject2-8cf6b",
  storageBucket: "cloudproject2-8cf6b.firebasestorage.app",
  messagingSenderId: "4673065884",
  appId: "1:4673065884:web:6e4996276f399c0539ee59",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
