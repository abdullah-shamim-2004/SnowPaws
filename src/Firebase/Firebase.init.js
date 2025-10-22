// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCezq6WS5jXfp3FbaPFPK0ALFrLDzT8C1A",
  authDomain: "snow-paws.firebaseapp.com",
  projectId: "snow-paws",
  storageBucket: "snow-paws.firebasestorage.app",
  messagingSenderId: "117265036819",
  appId: "1:117265036819:web:50354b0a9f9fae6e9831e6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
export default auth;
