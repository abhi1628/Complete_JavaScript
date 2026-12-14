// Custom error classes
// Subclassing Error lets callers handle failures by type.
//
// Run: node 10_error_handling/02_custom_errors.js

export class ValidationError extends Error {
  constructor(field, message) {
    super(`${field}: ${message}`);
    this.name = 'ValidationError';
    this.field = field;
  }
}

export class NotFoundError extends Error {
  name = 'NotFoundError';
}

export function validateUser(user) {
  const errors = [];
  if (!user.name?.trim()) errors.push(new ValidationError('name', 'is required'));
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(user.email ?? '')) errors.push(new ValidationError('email', 'is invalid'));
  if (!(user.age >= 13)) errors.push(new ValidationError('age', 'must be at least 13'));
  if (errors.length) throw new AggregateError(errors, 'invalid user');
  return true;
}

if (import.meta.main) {
  try {
    validateUser({ name: ' ', email: 'nope', age: 9 });
  } catch (err) {
    if (err instanceof AggregateError) {
      console.log(err.message);
      for (const e of err.errors) console.log(`  ${e.name} (${e.field}) ${e.message}`);
    }
  }
  console.log('valid user:', validateUser({ name: 'Asha', email: 'asha@example.com', age: 30 }));

  const err = new NotFoundError('user 42');
  console.log(err instanceof NotFoundError, err instanceof Error, `${err}`);
}
