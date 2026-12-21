import { logger } from '../core/logger/logger.js';

export interface RetryOptions {
  maxAttempts?: number;
  delayMs?: number;
  retryOn?: (error: unknown) => boolean;
}

export class RetryStrategy {
  async execute<T>(operation: () => Promise<T>, options: RetryOptions = {}): Promise<T> {
    const { maxAttempts = 3, delayMs = 250, retryOn = () => true } = options;
    if (!Number.isInteger(maxAttempts) || maxAttempts < 1) {
      throw new RangeError('maxAttempts must be a positive integer');
    }
    if (!Number.isFinite(delayMs) || delayMs < 0) {
      throw new RangeError('delayMs must be a non-negative number');
    }

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        return await operation();
      } catch (error) {
        if (attempt === maxAttempts || !retryOn(error)) {
          throw error;
        }

        logger.warn('Retrying operation after failure', {
          attempt,
          maxAttempts,
          error: error instanceof Error ? { name: error.name, message: error.message } : error,
        });
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }

    throw new Error('Retry operation exited without a result');
  }
}
