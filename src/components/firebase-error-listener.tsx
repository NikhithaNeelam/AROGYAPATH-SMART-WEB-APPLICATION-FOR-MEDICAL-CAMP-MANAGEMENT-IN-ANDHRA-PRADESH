'use client';

import { useEffect, useState } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import {
  FirestorePermissionError,
  type SecurityRuleContext,
} from '@/firebase/errors';
import { useUser } from '@/firebase';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const RequestDeniedError = ({ error }: { error: FirestorePermissionError }) => {
  const { user } = useUser();
  let context: SecurityRuleContext | null = null;
  try {
    context = JSON.parse(error.message) as SecurityRuleContext;
  } catch (e) {
    //
  }

  return (
    <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Permission Denied</AlertDialogTitle>
          <AlertDialogDescription>
            Your request was denied by Firestore Security Rules.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {context && (
            <div className="text-sm bg-muted p-4 rounded-md overflow-x-auto">
            <p>
                <span className="font-semibold">Operation:</span>{' '}
                <code className="text-red-500">{context.operation}</code>
            </p>
            <p>
                <span className="font-semibold">Path:</span>{' '}
                <code className="text-red-500">{context.path}</code>
            </p>
            <p>
                <span className="font-semibold">Authenticated:</span>{' '}
                <code className="text-red-500">{user ? 'true' : 'false'}</code>
            </p>
            {user && (
                <p>
                <span className="font-semibold">User ID:</span>{' '}
                <code className="text-red-500">{user.uid}</code>
                </p>
            )}
            {context.requestResourceData && (
                <div>
                <span className="font-semibold">Request Data:</span>
                <pre className="text-red-500 text-xs">
                    {JSON.stringify(context.requestResourceData, null, 2)}
                </pre>
                </div>
            )}
            </div>
        )}
        <AlertDialogFooter>
          <AlertDialogAction onClick={() => window.location.reload()}>
            Dismiss
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export function FirebaseErrorListener() {
  const [error, setError] = useState<FirestorePermissionError | null>(null);

  useEffect(() => {
    const handleError = (e: FirestorePermissionError) => {
      if (process.env.NODE_ENV === 'development') {
        setError(e);
      }
      console.error(e);
    };

    errorEmitter.on('permission-error', handleError);

    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, []);

  if (error && process.env.NODE_ENV === 'development') {
    return <RequestDeniedError error={error} />;
  }

  return null;
}
