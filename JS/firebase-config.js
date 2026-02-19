const firebaseConfig = {
  apiKey: "AIzaSyDuD63bU4US-3KmN7-QikeTgW0nB7QRFnM",
  authDomain: "meudelivery-b21af.firebaseapp.com",
  databaseURL: "https://meudelivery-b21af-default-rtdb.firebaseio.com",
  projectId: "meudelivery-b21af",
  storageBucket: "meudelivery-b21af.firebasestorage.app",
  messagingSenderId: "848725278102",
  appId: "1:848725278102:web:ff83b719b9f5a7689ff1b7"
};

// Inicializa o Firebase (versão compat que você está usando no HTML)
firebase.initializeApp(firebaseConfig);
const db = firebase.database();