'use client';
import {
  type User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { useEffect, useState } from 'react';
import { useAuth, useFirestore } from '@/firebase/provider';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useDoc } from '../firestore/use-doc';

export function useUser() {
  const auth = useAuth();
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const docRef =
    user && firestore ? doc(firestore, 'users', user.uid) : null;
  const { data: userData, loading: userDataLoading } = useDoc<any>(docRef);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    };

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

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
    
    await updateProfile(user, { displayName: profileData.name });

    const userDocRef = doc(firestore, 'users', user.uid);
    const newUserData = {
        name: profileData.name,
        email: user.email,
        role: profileData.role,
    };
    await setDoc(userDocRef, newUserData);

    // No need to call setUser here, onAuthStateChanged will handle it
    return userCredential;
  };

  const signOut = () => {
    if (!auth) throw new Error("Firebase Auth not initialized");
    return auth.signOut();
  }

  return { user, userData, loading: loading || userDataLoading, signIn, signUp, signOut };
}
