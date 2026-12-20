import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { throwError } from 'rxjs';
import { ApiError } from '@api/data';
import { AuthService } from '../../service/auth.service';
import { LoginPage } from './login-page';

describe('LoginPage', () => {
  let call: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    call = vi.fn(() =>
      throwError(
        () =>
          new ApiError(
            400,
            'api.common.validation-error',
            [{ property: 'email', messages: ['api.auth.login.error.email.invalid'] }],
            'Erreur serveur',
          ),
      ),
    );

    TestBed.configureTestingModule({
      imports: [LoginPage],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: convertToParamMap({}) } },
        },
        { provide: AuthService, useValue: { login: call } },
      ],
    });
  });

  it('rejects empty form before API call', () => {
    const fixture = TestBed.createComponent(LoginPage);
    fixture.detectChanges();

    fixture.componentInstance.submit();
    fixture.detectChanges();

    expect(call).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain('L’adresse e-mail est requise.');
  });

  it('shows backend field errors after valid submission', () => {
    const fixture = TestBed.createComponent(LoginPage);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;

    for (const [id, value] of [
      ['login-email', 'a@example.org'],
      ['login-password', 'very-long-password'],
    ]) {
      const field = host.querySelector<HTMLInputElement>('#' + id)!;
      field.value = value;
      field.dispatchEvent(new Event('input'));
    }

    fixture.componentInstance.submit();
    fixture.detectChanges();

    expect(call).toHaveBeenCalledTimes(1);
    expect(host.textContent).toContain('Saisissez une adresse e-mail valide.');
    expect(host.textContent).toContain('Erreur serveur');
  });
});