import type { TestDataBuilder } from '../builders/TestDataBuilder.js';

export interface UserDataStrategy {
  configure(builder: TestDataBuilder): TestDataBuilder;
}

export class MemberUserStrategy implements UserDataStrategy {
  configure(builder: TestDataBuilder): TestDataBuilder {
    return builder.withRole('member');
  }
}

export class AdminUserStrategy implements UserDataStrategy {
  configure(builder: TestDataBuilder): TestDataBuilder {
    return builder.withRole('admin');
  }
}
