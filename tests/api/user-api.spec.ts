import { createServer } from 'node:http';
import { expect, request, test } from '@playwright/test';
import { UserSchema } from '../../src/data/users/user.schema.js';
import { ApiClient } from '../../src/api/clients/ApiClient.js';

test('API client validates response bodies against Zod schemas', async () => {
  const server = createServer((_request, response) => {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(
      JSON.stringify({ name: 'Example User', email: 'example@example.test', role: 'member' }),
    );
  });

  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const address = server.address();
  if (!address || typeof address === 'string') {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
    throw new Error('Test server did not bind to a TCP port');
  }

  const context = await request.newContext({
    baseURL: `http://127.0.0.1:${address.port}`,
  });

  try {
    const user = await new ApiClient(context).get('/users/1', UserSchema);
    expect(user.email).toBe('example@example.test');
  } finally {
    await context.dispose();
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
