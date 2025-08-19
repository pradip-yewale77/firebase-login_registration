import { createContext, useContext, useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged
} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

const FirebaseContext = createContext(null);

const firebaseConfig = {
  apiKey: "AIzaSyBixiEGY2LGy1VXHkL2uVZmRfiJBChLeiQ",
  authDomain: "bookfy-8360e.firebaseapp.com",
  projectId: "bookfy-8360e",
  storageBucket: "bookfy-8360e.appspot.com", 
  messagingSenderId: "269471470586",
  appId: "1:269471470586:web:1b35ff47963c387d0c4a43",
};

export const useFirebase = () => useContext(FirebaseContext);

// ✅ Initialize Firebase app
const app = initializeApp(firebaseConfig);
const firebaseAuth = getAuth(app);
const firestore = getFirestore(app);

// ✅ Google Auth Provider
const googleProvider = new GoogleAuthProvider();

export const FirebaseProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // ✅ Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, (currentUser) => {
      setUser(currentUser ? currentUser : null);
    });
    return () => unsubscribe(); // cleanup
  }, []);

  // signup
  const signupUserWithEmailAndPassword = (email, password) => {
    return createUserWithEmailAndPassword(firebaseAuth, email, password);
  };

  // signin (email/password)
  const signinUserWithEmailAndPassword = (email, password) => {
    return signInWithEmailAndPassword(firebaseAuth, email, password);
  };

  // signin with Google
  const signinWithGoogle = () => {
    return signInWithPopup(firebaseAuth, googleProvider);
  };



  const isLoggedIn = !!user;

  return (
    <FirebaseContext.Provider 
      value={{ 
        signupUserWithEmailAndPassword, 
        signinUserWithEmailAndPassword, 
        signinWithGoogle,
        isLoggedIn,
        user
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};
