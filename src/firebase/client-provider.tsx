'use client';

import {
  FirebaseProvider,
  initializeFirebase,
} from '@/firebase/provider';
import type { ReactNode } from 'react';

// This provider is intended to be used in the root layout of your app.
// It will ensure that Firebase is initialized only once and that the same
// instance is used across your app.
export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  return (
    <FirebaseProvider initializeFirebase={initializeFirebase}>
      {children}
    </FirebaseProvider>
  );
}
