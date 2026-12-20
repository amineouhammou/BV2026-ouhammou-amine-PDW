import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { environment } from '@env';

@Injectable({ providedIn: 'root' })
export class CsrfTokenService {
  private readonly document = inject(DOCUMENT);

  read(): string | null {
    const prefix = `${environment.csrfCookieName}=`;
    const cookie = this.document.cookie
      .split(';')
      .map((value) => value.trim())
      .find((value) => value.startsWith(prefix));

    if (!cookie) return null;

    try {
      return decodeURIComponent(cookie.slice(prefix.length));
    } catch {
      return null;
    }
  }
}