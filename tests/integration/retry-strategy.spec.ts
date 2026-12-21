import { test, expect } from '@playwright/test';
import { RetryStrategy } from '../../src/strategies/RetryStrategy.js';

test('retry strategy returns the first successful result', async () => {
  const retry = new RetryStrategy();
  let attempts = 0;

  const result = await retry.execute(
    async () => {
      attempts += 1;
      if (attempts < 2) throw new Error('Temporary failure');
      return 'complete';
    },
    { delayMs: 0 },
  );

  expect(result).toBe('complete');
  expect(attempts).toBe(2);
});

test('retry strategy does not retry when the predicate rejects an error', async () => {
  const retry = new RetryStrategy();
  let attempts = 0;

  await expect(
    retry.execute(
      async () => {
        attempts += 1;
        throw new Error('Permanent failure');
      },
      { retryOn: () => false, delayMs: 0 },
    ),
  ).rejects.toThrow('Permanent failure');

  expect(attempts).toBe(1);
});
