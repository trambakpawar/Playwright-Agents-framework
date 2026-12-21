import { TestDataBuilder } from '../builders/TestDataBuilder.js';
import { logger } from '../core/logger/logger.js';
import type { User } from '../data/users/user.schema.js';
import { MemberUserStrategy, type UserDataStrategy } from '../strategies/UserDataStrategy.js';

export class UserFactory {
  static create(strategy: UserDataStrategy = new MemberUserStrategy()): User {
    const user = strategy.configure(new TestDataBuilder()).build();
    logger.debug('Generated test user', { role: user.role });
    return user;
  }

  static from(overrides: Partial<User>): User {
    const builder = new TestDataBuilder();
    if (overrides.name !== undefined) builder.withName(overrides.name);
    if (overrides.email !== undefined) builder.withEmail(overrides.email);
    if (overrides.role !== undefined) builder.withRole(overrides.role);
    return builder.build();
  }
}
