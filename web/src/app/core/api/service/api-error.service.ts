import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { ApiError } from '../data/model/api-error.model';
import { ApiResponse } from '../data/model/api-response.model';
import { ApiValidationError } from '../data/model/api-validation-error.model';

const ERROR_MESSAGES: Readonly<Record<string, string>> = {
  'api.auth.email-already-used': 'Un compte utilise déjà cette adresse e-mail.',
  'api.auth.invalid-credentials': 'Adresse e-mail ou mot de passe incorrect.',
  'api.auth.password-policy-invalid': 'Le mot de passe ne respecte pas les critères demandés.',
  'api.auth.refresh-invalid': 'Votre session a expiré. Veuillez vous reconnecter.',
  'api.auth.unauthorized': 'Votre session a expiré. Veuillez vous reconnecter.',
  'api.common.validation-error': 'Certains champs doivent être corrigés.',
  'api.security.csrf-invalid': 'La vérification de sécurité a échoué. Réessayez.',
  'api.security.origin-invalid': 'Cette requête ne provient pas d’une origine autorisée.',
};

const VALIDATION_MESSAGES: Readonly<Record<string, string>> = {
  'api.auth.login.error.email.invalid': 'Saisissez une adresse e-mail valide.',
};

@Injectable({ providedIn: 'root' })
export class ApiErrorService {
  normalize(error: unknown): ApiError {
    if (error instanceof ApiError) {
      return error;
    }

    if (error instanceof HttpErrorResponse) {
      const envelope = this.asApiResponse(error.error);
      const code = envelope?.code ?? this.fallbackCode(error.status);
      const validationErrors = envelope?.validationErrors ?? [];
      return new ApiError(
        error.status,
        code,
        validationErrors,
        this.messageForCode(code, error.status),
      );
    }

    return new ApiError(
      0,
      'api.common.error',
      [],
      'Une erreur inattendue est survenue. Réessayez dans un instant.',
    );
  }

  fieldMessage(error: ApiError, property: string): string | null {
    const validationError = this.findValidationError(error.validationErrors, property);
    const messageKey = validationError?.messages[0];
    return messageKey ? (VALIDATION_MESSAGES[messageKey] ?? error.userMessage) : null;
  }

  private asApiResponse(value: unknown): ApiResponse<unknown> | null {
    if (!value || typeof value !== 'object') {
      return null;
    }
    const candidate = value as Partial<ApiResponse<unknown>>;
    if (
      typeof candidate.code !== 'string' ||
      typeof candidate.result !== 'boolean' ||
      !Array.isArray(candidate.validationErrors)
    ) {
      return null;
    }
    return candidate as ApiResponse<unknown>;
  }

  private fallbackCode(status: number): string {
    if (status === 0) {
      return 'api.network.unavailable';
    }
    return 'api.common.error';
  }

  private messageForCode(code: string, status: number): string {
    if (code === 'api.network.unavailable' || status === 0) {
      return 'Le service HOOS est momentanément inaccessible.';
    }
    return ERROR_MESSAGES[code] ?? 'Une erreur est survenue. Réessayez dans un instant.';
  }

  private findValidationError(
    validationErrors: ApiValidationError[],
    property: string,
  ): ApiValidationError | null {
    for (const validationError of validationErrors) {
      if (validationError.property === property) {
        return validationError;
      }
      const child = this.findValidationError(validationError.children ?? [], property);
      if (child) {
        return child;
      }
    }
    return null;
  }
}