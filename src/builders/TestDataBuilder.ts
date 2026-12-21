import { faker } from '@faker-js/faker';
import { UserSchema, type User } from '../data/users/user.schema.js';

export class TestDataBuilder {
  private readonly user: User = {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    role: 'member',
  };

  withName(name: string): this {
    this.user.name = name;
    return this;
  }

  withEmail(email: string): this {
    this.user.email = email;
    return this;
  }

  withRole(role: User['role']): this {
    this.user.role = role;
    return this;
  }

  build(): User {
    return UserSchema.parse(this.user);
  }
}
