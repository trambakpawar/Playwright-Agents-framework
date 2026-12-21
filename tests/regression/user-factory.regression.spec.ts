import { test, expect } from '@playwright/test';
import { UserFactory } from '../../src/factories/UserFactory.js';
import { UserSchema } from '../../src/data/users/user.schema.js';
import { AdminUserStrategy } from '../../src/strategies/UserDataStrategy.js';

test('generated member users satisfy the user schema', () => {
  expect(UserSchema.safeParse(UserFactory.create()).success).toBe(true);
});

test('the admin strategy creates an administrator user', () => {
  expect(UserFactory.create(new AdminUserStrategy()).role).toBe('admin');
});

test('factory overrides are validated before use', () => {
  const user = UserFactory.from({ name: 'Test User', email: 'test@example.test' });

  expect(user).toMatchObject({ name: 'Test User', email: 'test@example.test', role: 'member' });
  expect(() => UserFactory.from({ email: 'not-an-email' })).toThrow();
});
