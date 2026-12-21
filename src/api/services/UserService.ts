import type { APIRequestContext } from '@playwright/test';
import { ApiClient } from '../clients/ApiClient.js';
import { UserSchema, type User } from '../../data/users/user.schema.js';

export class UserService {
  private readonly client: ApiClient;

  constructor(request: APIRequestContext) {
    this.client = new ApiClient(request);
  }

  getById(id: string): Promise<User> {
    return this.client.get(`/users/${encodeURIComponent(id)}`, UserSchema);
  }

  create(user: User): Promise<User> {
    return this.client.post('/users', user, UserSchema);
  }
}
