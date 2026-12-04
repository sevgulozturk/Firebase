 // Import the functions you need from the SDKs you need
 import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
 import {
 getDatabase,
 ref,
 child,
 get,
   push,
   set,
   onValue,
   serverTimestamp,


 }from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";


//TODO: Add SDKs for Firebase products that you want to use
//https://www.firebase.google.com/docs/web/setup#available-libraries


 // TODO: Add SDKs for Firebase products that you want to use
 // https://firebase.google.com/docs/web/setup#available-libraries


 // Your web app's Firebase configuration
 const firebaseConfig = {
   apiKey: "AIzaSyBpZ7huMw9STaGyBZLpNc5ubsXI1NNlGSY",
   authDomain: "humberdemo-fea9e.firebaseapp.com",
   projectId: "humberdemo-fea9e",
   storageBucket: "humberdemo-fea9e.firebasestorage.app",
   messagingSenderId: "834848836433",
   appId: "1:834848836433:web:34932ebb69ff0941d32170"
 };


 // Initialize Firebase
 const app = initializeApp(firebaseConfig);


 const database = getDatabase();


 const comments = ref(database, '/comments');


 console.log(comments);


 onValue(


   comments,
   (snapshot) => {
       let chat = document.getElementById("chat");
       snapshot.forEach((childSnapshot) => {
          
const childKey = childSnapshot.key;
const childData = childSnapshot.val();
           console.log(childData.name);


           chat.innerHTML += `<li>${childData.name} -  ${childData.comment}</li>`;




  });
});








const add = document.getElementById("add");


add.addEventListener("click", function () {


   const name = document.getElementById("name");
   const comment = document.getElementById("comment");


   console.log(name.value);
const newCommentRef = push(comments);


set(newCommentRef, {


   name: name.value,
   comment: comment.value,
   timestamp: serverTimestamp(),
});


});