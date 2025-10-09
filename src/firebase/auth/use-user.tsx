'use client';
import {
  type User,
  onAuthStateChanged,
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { useEffect, useState, useMemo } from 'react';
import { useFirebaseApp, useFirestore } from '@/firebase/provider';
import { doc, setDoc } from 'firebase/firestore';

export function useUser() {
  const app = useFirebaseApp();
  const firestore = useFirestore();
  const auth = useMemo(() => getAuth(app), [app]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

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
        role: profileData.role
    });
    return userCredential;
  };

  const signOut = () => auth.signOut();

  return { user, loading, signIn, signUp, signOut };
}
