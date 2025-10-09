export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete' | 'write';
  requestResourceData?: any;
};

export class FirestorePermissionError extends Error {
  constructor(context: SecurityRuleContext) {
    super(JSON.stringify(context, null, 2));
    this.name = 'FirestorePermissionError';
    // This is to make the error message more readable in the console.
    // The actual context is still available in the message property.
    Object.defineProperty(this, 'message', {
      value: `FirestorePermissionError: Insufficient permissions for ${context.operation} at ${context.path}`,
      enumerable: false,
      writable: true,
    });
  }
}
