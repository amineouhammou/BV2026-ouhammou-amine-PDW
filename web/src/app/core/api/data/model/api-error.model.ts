import { ApiValidationError } from './api-validation-error.model';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    readonly validationErrors: ApiValidationError[],
    readonly userMessage: string,
  ) {
    super(userMessage);
    this.name = 'ApiError';
  }
}