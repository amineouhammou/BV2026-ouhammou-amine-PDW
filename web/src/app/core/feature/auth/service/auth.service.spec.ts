import { TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import { ApiService } from '@api/service';
import { API_ENDPOINTS, ApiResponse } from '@api/data';
import { AuthService } from './auth.service';
import { AuthStatus } from '../data/enum/auth-status.enum';

describe('AuthService', () => {
  it('shares session restoration and updates the state', () => {
    const response = new Subject<ApiResponse<{ id: string }>>();
    const get = vi.fn(() => response);
    TestBed.configureTestingModule({ providers: [{ provide: ApiService, useValue: { get } }] });
    const auth = TestBed.inject(AuthService);

    expect(auth.status()).toBe(AuthStatus.Unknown);

    const results: boolean[] = [];
    auth.restoreSession().subscribe((v) => results.push(v));
    auth.restoreSession().subscribe((v) => results.push(v));

    expect(get).toHaveBeenCalledTimes(1);
    expect(get).toHaveBeenCalledWith(API_ENDPOINTS.account.me);

    response.next({ code: 'ok', result: true, data: { id: '1' }, validationErrors: [] });
    response.complete();

    expect(results).toEqual([true, true]);
    expect(auth.session()?.accountId).toBe('1');
  });

  it('authenticates after login and clears state on logout', () => {
    const post = vi.fn((path: string) =>
      of({
        code: 'ok',
        result: true,
        data:
          path === API_ENDPOINTS.auth.login
            ? { authenticated: true, accountId: '1', email: 'a@example.org' }
            : { authenticated: false },
        validationErrors: [],
      }),
    );
    TestBed.configureTestingModule({ providers: [{ provide: ApiService, useValue: { post } }] });
    const auth = TestBed.inject(AuthService);

    auth.login({ email: 'a@example.org', password: 'password' }).subscribe();
    expect(auth.isAuthenticated()).toBe(true);

    auth.logout().subscribe();
    expect(auth.status()).toBe(AuthStatus.Unauthenticated);
    expect(auth.session()).toBeNull();
  });
});