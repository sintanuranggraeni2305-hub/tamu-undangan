// Import Firebase App
import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

// Import Realtime Database
import {
  getDatabase,
  ref,
  push,
  onValue
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Konfigurasi Firebase
 const firebaseConfig = {
    apiKey: "AIzaSyAgjhXZZkaJPa-Y_q7Q7ZZlFkcsTREmhUc",
    authDomain: "tamu-undangan-268ed.firebaseapp.com",
    databaseURL: "https://tamu-undangan-268ed-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "tamu-undangan-268ed",
    storageBucket: "tamu-undangan-268ed.firebasestorage.app",
    messagingSenderId: "978171806002",
    appId: "1:978171806002:web:66574ac99d45daec60d72b",
    measurementId: "G-K293YX42YN"
  };

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Hubungkan ke Database
const database = getDatabase(app);

// Export supaya bisa dipakai file lain
export {
  database,
  ref,
  push,
  onValue
};