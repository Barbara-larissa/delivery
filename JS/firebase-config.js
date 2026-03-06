// ======================
// CONFIGURAÇÃO DO FIREBASE
// ======================

const firebaseConfig = {
  apiKey: "AIzaSyDuD63bU4US-3KmN7-QikeTgW0nB7QRFnM",
  authDomain: "meudelivery-b21af.firebaseapp.com",
  databaseURL: "https://meudelivery-b21af-default-rtdb.firebaseio.com",
  projectId: "meudelivery-b21af",
  storageBucket: "meudelivery-b21af.firebasestorage.app",
  messagingSenderId: "848725278102",
  appId: "1:848725278102:web:ff83b719b9f5a7689ff1b7"
};

// Inicializa o Firebase (versão compat)
firebase.initializeApp(firebaseConfig);

// Cria referência global ao banco
const db = firebase.database();

// Teste rápido
console.log("✅ Firebase inicializado com sucesso!");