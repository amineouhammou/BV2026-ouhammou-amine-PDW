import { HttpErrorResponse } from '@angular/common/http';

import { ApiError } from '../data/model/api-error.model';
import { ApiErrorService } from './api-error.service';

describe('ApiErrorService', () => {
  const service = new ApiErrorService();

  it('preserves an already normalized error', () => {
    const error = new ApiError(400, 'test', [], 'test');
    expect(service.normalize(error)).toBe(error);
  });

  it('translates an API validation error, including nested fields', () => {
    const error = service.normalize(
      new HttpErrorResponse({
        status: 400,
        error: {
          code: 'api.common.validation-error',
          result: false,
          data: null,
          validationErrors: [
            {
              property: 'account',
              messages: [],
              children: [{ property: 'email', messages: ['api.auth.login.error.email.invalid'] }],
            },
          ],
        },
      }),
    );
    expect(error.status).toBe(400);
    expect(service.fieldMessage(error, 'email')).toBe('Saisissez une adresse e-mail valide.');
    expect(service.fieldMessage(error, 'password')).toBeNull();
  });

  it('handles network errors', () =>
    expect(service.normalize(new HttpErrorResponse({ status: 0 })).code).toBe(
      'api.network.unavailable',
    ));
});