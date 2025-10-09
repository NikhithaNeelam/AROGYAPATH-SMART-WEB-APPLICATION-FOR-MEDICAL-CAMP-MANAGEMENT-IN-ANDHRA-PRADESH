'use client';
import {
  type User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { useEffect, useState, useMemo } from 'react';
import { useAuth, useFirestore } from '@/firebase/provider';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export function useUser() {
  const auth = useAuth();
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth || !firestore) {
      setLoading(false);
      return;
    };

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        try {
            const userDocRef = doc(firestore, 'users', user.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists()) {
              setUserData({ id: userDoc.id, ...userDoc.data() });
            } else {
              // If the user exists in Auth but not Firestore, maybe they were just created.
              // We can create their profile document here if needed, or handle as an incomplete profile.
              setUserData(null); 
            }
        } catch(e) {
            console.error("Failed to fetch user data:", e);
            setUserData(null);
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth, firestore]);

  const signIn = (email: string, pass: string) => {
    if (!auth) throw new Error("Firebase Auth not initialized");
    return signInWithEmailAndPassword(auth, email, pass);
  }

  const signUp = async (
    email: string,
    pass: string,
    profileData: { name: string; role: string }
  ) => {
    if (!auth || !firestore) throw new Error("Firebase not initialized");
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      pass
    );
    const user = userCredential.user;
    
    // Update profile in Firebase Auth
    await updateProfile(user, { displayName: profileData.name });

    // Create user document in Firestore
    const userDocRef = doc(firestore, 'users', user.uid);
    const newUserData = {
        name: profileData.name,
        email: user.email,
        role: profileData.role,
    };
    await setDoc(userDocRef, newUserData);

    // Manually set user data after sign up to provide immediate feedback to the UI
    setUser(user);
    setUserData({
        id: user.uid,
        ...newUserData
    });
    return userCredential;
  };

  const signOut = () => {
    if (!auth) throw new Error("Firebase Auth not initialized");
    return auth.signOut();
  }

  return { user, userData, loading, signIn, signUp, signOut };
}
