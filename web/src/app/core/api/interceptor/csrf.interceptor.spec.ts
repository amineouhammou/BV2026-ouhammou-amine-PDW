import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CsrfTokenService } from '../service/csrf-token.service';
import { buildApiUrl } from '../utils/api-url.util';
import { csrfInterceptor } from './csrf.interceptor';

describe('csrfInterceptor', () => {
  let http: HttpClient;
  let testing: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([csrfInterceptor])),
        provideHttpClientTesting(),
        { provide: CsrfTokenService, useValue: { read: () => 'token' } },
      ],
    });

    http = TestBed.inject(HttpClient);
    testing = TestBed.inject(HttpTestingController);
  });

  afterEach(() => testing.verify());

  it('adds CSRF to API writes', () => {
    http.post(buildApiUrl('/auth/logout'), null).subscribe();
    const req = testing.expectOne(buildApiUrl('/auth/logout'));
    expect(req.request.headers.get('X-CSRF-Token')).toBe('token');
    req.flush({});
  });

  it('does not attach it to safe or external requests', () => {
    const url = buildApiUrl('/account/me');
    http.get(url).subscribe();
    const req = testing.expectOne(url);
    expect(req.request.headers.has('X-CSRF-Token')).toBe(false);
    req.flush({});

    http.post('https://example.invalid/test', null).subscribe();
    const external = testing.expectOne('https://example.invalid/test');
    expect(external.request.headers.has('X-CSRF-Token')).toBe(false);
    external.flush({});
  });
});