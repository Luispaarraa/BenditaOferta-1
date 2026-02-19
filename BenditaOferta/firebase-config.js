// Configuración de Firebase
// Reemplaza los valores con los de tu proyecto en https://console.firebase.google.com

const firebaseConfig = {

    
    apiKey: "TU_API_KEY",
    authDomain: "tu-proyecto.firebaseapp.com",
    projectId: "310704",
    storageBucket: "tu-proyecto.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

// Inicializar Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore(app);

// Referencias a colecciones
const postsRef = db.collection('posts');
const commentsRef = db.collection('comments');
