import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as AuthActions from './auth.actions';
import { ShopApiService } from '../../services/shop-api.service';
import { NotificationService } from '../../services/notification.service';

@Injectable()
export class AuthEffects {
  private apiService = inject(ShopApiService);
  private notificationService = inject(NotificationService);

  login$ = createEffect(() => {
    const actions$ = inject(Actions);
    return actions$.pipe(
      ofType(AuthActions.login),
      switchMap(({ username, password }) =>
        this.apiService.login(username, password).pipe(
          map((response) => {
            this.notificationService.success('Connexion réussie !', 'Fermer');
            return AuthActions.loginSuccess({ access: response.access, refresh: response.refresh });
          }),
          catchError((error) => {
            const errorMessage = error.message || 'Échec de la connexion. Veuillez vérifier vos identifiants.';
            this.notificationService.error(errorMessage);
            return of(AuthActions.loginFailure({ error: errorMessage }));
          })
        )
      )
    );
  });

  refreshToken$ = createEffect(() => {
    const actions$ = inject(Actions);
    return actions$.pipe(
      ofType(AuthActions.refreshToken),
      switchMap(({ refresh }) =>
        this.apiService.refreshToken(refresh).pipe(
          map((response) => AuthActions.refreshTokenSuccess({ access: response.access })),
          catchError((error) => of(AuthActions.refreshTokenFailure({ error: error.message || 'Token refresh failed' })))
        )
      )
    );
  });
}

