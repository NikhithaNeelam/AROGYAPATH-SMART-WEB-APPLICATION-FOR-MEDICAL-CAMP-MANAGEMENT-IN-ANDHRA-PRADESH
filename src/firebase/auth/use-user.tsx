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
    if (!auth || !firestore) return;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const userDocRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUserData({ id: userDoc.id, ...userDoc.data() });
        } else {
          setUserData(null);
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth, firestore]);

  const signIn = (email: string, pass: string) =>
    signInWithEmailAndPassword(auth, email, pass);

  const signUp = async (
    email: string,
    pass: string,
    profileData: { name: string; role: string }
  ) => {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      pass
    );
    const user = userCredential.user;
    await updateProfile(user, { displayName: profileData.name });
    const userDocRef = doc(firestore, 'users', user.uid);
    await setDoc(userDocRef, {
      name: profileData.name,
      email: user.email,
      role: profileData.role,
    });
    // Manually set user data after sign up to avoid waiting for onAuthStateChanged
    setUserData({
        id: user.uid,
        name: profileData.name,
        email: user.email,
        role: profileData.role
    });
    return userCredential;
  };

  const signOut = () => auth.signOut();

  return { user, userData, loading, signIn, signUp, signOut };
}
