import { Firestore, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  // config copied from Firebase console when creating a web app
  apiKey: "AIzaSyCTKfv3IDeXPMKPANRl_gHnXfHiXbysCxM",
  authDomain: "firstest-e29c9.firebaseapp.com",
  databaseURL: "https://firstest-e29c9-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "firstest-e29c9",
  storageBucket: "firstest-e29c9.firebasestorage.app",
  messagingSenderId: "190457174512",
  appId: "1:190457174512:web:63ba1db19a06b8ffa0e535",
  measurementId: "G-G3QD2V7J3F"  
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app, databaseId = '(default)');

export const fetchAuth = initializeAuth(app);