import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of, throwError } from 'rxjs';
import { AuthEffects } from './auth.effects';
import * as AuthActions from './auth.actions';
import { ShopApiService } from '../../services/shop-api.service';
import { NotificationService } from '../../services/notification.service';
import { take } from 'rxjs/operators';

describe('AuthEffects', () => {
  let actions$: Observable<any>;
  let effects: AuthEffects;
  let apiService: jasmine.SpyObj<ShopApiService>;
  let notificationService: jasmine.SpyObj<NotificationService>;

  beforeEach(() => {
    const apiServiceSpy = jasmine.createSpyObj('ShopApiService', ['login']);
    const notificationServiceSpy = jasmine.createSpyObj('NotificationService', ['success', 'error']);

    TestBed.configureTestingModule({
      providers: [
        AuthEffects,
        provideMockActions(() => actions$),
        { provide: ShopApiService, useValue: apiServiceSpy },
        { provide: NotificationService, useValue: notificationServiceSpy },
      ],
    });

    effects = TestBed.inject(AuthEffects);
    apiService = TestBed.inject(ShopApiService) as jasmine.SpyObj<ShopApiService>;
    notificationService = TestBed.inject(NotificationService) as jasmine.SpyObj<NotificationService>;
  });

  describe('login$', () => {
    it('should return loginSuccess on successful login', (done) => {
      const credentials = { username: 'test', password: 'test' };
      const response = { access: 'access_token', refresh: 'refresh_token' };

      actions$ = new Observable((subscriber) => {
        subscriber.next(AuthActions.login(credentials));
      });

      apiService.login.and.returnValue(of(response));

      effects.login$.pipe(take(1)).subscribe((action) => {
        expect(action.type).toBe('[Auth] Login Success');
        if (action.type === '[Auth] Login Success') {
          expect(action.access).toBe('access_token');
          expect(action.refresh).toBe('refresh_token');
        }
        expect(apiService.login).toHaveBeenCalledWith(credentials.username, credentials.password);
        expect(notificationService.success).toHaveBeenCalled();
        done();
      });
    });

    it('should return loginFailure on login error', (done) => {
      const credentials = { username: 'test', password: 'test' };
      const error = new Error('Invalid credentials');

      actions$ = new Observable((subscriber) => {
        subscriber.next(AuthActions.login(credentials));
      });

      apiService.login.and.returnValue(throwError(() => error));

      effects.login$.pipe(take(1)).subscribe((action) => {
        expect(action.type).toBe('[Auth] Login Failure');
        if (action.type === '[Auth] Login Failure') {
          expect(action.error).toContain('Invalid credentials');
        }
        expect(notificationService.error).toHaveBeenCalled();
        done();
      });
    });
  });
});

