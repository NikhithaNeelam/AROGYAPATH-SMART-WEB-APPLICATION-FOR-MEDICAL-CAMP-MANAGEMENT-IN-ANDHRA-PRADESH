'use client';
import { useMemo } from 'react';

// This hook is a simple wrapper around useMemo that is intended to be used
// with Firebase queries. It will help to prevent re-renders when the query
// has not changed.
export function useMemoFirebase<T>(
  factory: () => T,
  deps: React.DependencyList
): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps);
}
