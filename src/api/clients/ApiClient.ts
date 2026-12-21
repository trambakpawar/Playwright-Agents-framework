import type { APIRequestContext } from '@playwright/test';
import type { output, ZodType } from 'zod';
import { FrameworkError } from '../../core/errors/FrameworkError.js';

export class ApiClient {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async get<TSchema extends ZodType>(path: string, schema: TSchema): Promise<output<TSchema>> {
    const response = await this.request.get(path);
    if (!response.ok()) {
      throw new FrameworkError(`GET ${path} failed with status ${response.status()}`);
    }
    return schema.parse(await response.json());
  }

  async post<TSchema extends ZodType>(
    path: string,
    data: unknown,
    schema: TSchema,
  ): Promise<output<TSchema>> {
    const response = await this.request.post(path, { data });
    if (!response.ok()) {
      throw new FrameworkError(`POST ${path} failed with status ${response.status()}`);
    }
    return schema.parse(await response.json());
  }
}
