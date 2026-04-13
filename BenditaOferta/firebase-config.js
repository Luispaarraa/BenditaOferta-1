// Configuración de Firebase
// Reemplaza los valores con los de tu proyecto en https://console.firebase.google.com
    
const firebaseConfig = {

    
    apiKey: "AIzaSyDR3y0n302QwFrO5O78Asjt0z7KNaFMB30",
    authDomain: "benditaoferta2.firebaseapp.com",
    projectId: "benditaoferta2",
    storageBucket: "benditaoferta2.firebasestorage.app",
    messagingSenderId: "673869502703",
    appId: "1:673869502703:web:a99d57033809f2131b631a",
    measurementId: "G-Z7JQGMLZ8S"
};


// Inicializar Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore(app);

// Referencias a colecciones
const postsRef = db.collection('posts');
const commentsRef = db.collection('comments');
// Prueba básica para leer documentos de la colección 'posts'
postsRef.get()
    .then((querySnapshot) => {
        querySnapshot.forEach((doc) => {
            console.log(doc.id, " => ", doc.data());
        });
    })
    .catch((error) => {
        console.error("Error al obtener documentos: ", error);
    });// firebase-config.js

const firebaseConfig = {
    apiKey: "AIzaSyDR3y0n302QwFrO5O78Asjt0z7KNaFMB30",
    authDomain: "benditaoferta2.firebaseapp.com",
    projectId: "benditaoferta2",
    storageBucket: "benditaoferta2.firebasestorage.app",
    messagingSenderId: "673869502703",
    appId: "1:673869502703:web:a99d57033809f2131b631a",
    measurementId: "G-Z7JQGMLZ8S"
};

// Inicializar Firebase solo una vez
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore(app);

// Exportar referencias si usas módulos
// export { db };

// Prueba básica para leer documentos de la colección 'posts'
db.collection('posts').get()
    .then((querySnapshot) => {
        querySnapshot.forEach((doc) => {
            console.log(doc.id, " => ", doc.data());
        });
    })
    .catch((error) => {
        console.error("Error al obtener documentos: ", error);
    });