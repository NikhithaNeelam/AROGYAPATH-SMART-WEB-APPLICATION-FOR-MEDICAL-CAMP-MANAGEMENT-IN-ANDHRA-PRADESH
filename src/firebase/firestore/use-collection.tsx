'use client';

import { useState, useEffect } from 'react';
import {
  onSnapshot,
  query,
  collection,
  type Firestore,
  type DocumentData,
  type CollectionReference,
  type Query,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useFirestore } from '../provider';

export function useCollection<T extends DocumentData>(
  collectionName: string
): { data: (T & { id: string })[] | null; loading: boolean } {
  const firestore = useFirestore();
  const [data, setData] = useState<(T & { id: string })[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firestore) {
      setData(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const collectionRef = collection(firestore, collectionName);
    
    const unsubscribe = onSnapshot(
      query(collectionRef),
      (querySnapshot) => {
        const items = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as (T & { id: string })[];
        setData(items);
        setLoading(false);
      },
      async (err) => {
        const permissionError = new FirestorePermissionError({
          path: collectionRef.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
        console.error(err);
        setData(null);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [firestore, collectionName]);

  return { data, loading };
}
