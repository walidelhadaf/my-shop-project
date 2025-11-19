import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { login } from '../../state/auth/auth.actions';
import { selectAuthLoading, selectAuthError, selectIsAuthenticated } from '../../state/auth/auth.selectors';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
  ],
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <mat-card-header>
          <mat-card-title>Login</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Username</mat-label>
              <input matInput [(ngModel)]="username" name="username" required />
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput type="password" [(ngModel)]="password" name="password" required />
            </mat-form-field>

            @if (error$ | async; as error) {
              <div class="error-message">{{ error }}</div>
            }

            <button
              mat-raised-button
              color="primary"
              type="submit"
              [disabled]="loading$ | async"
              class="full-width"
            >
              @if (loading$ | async) {
                <mat-spinner diameter="20" class="inline-spinner"></mat-spinner>
              } @else {
                Login
              }
            </button>
          </form>
        </mat-card-content>
        @if (isAuthenticated$ | async) {
          <mat-card-footer>
            <div class="success-message">✓ Logged in successfully!</div>
          </mat-card-footer>
        }
      </mat-card>
    </div>
  `,
  styles: [
    `
      .login-container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 60vh;
        padding: 2rem;
      }

      .login-card {
        width: 100%;
        max-width: 400px;
      }

      .full-width {
        width: 100%;
        margin-bottom: 1rem;
      }

      .error-message {
        color: #f44336;
        margin-bottom: 1rem;
        font-size: 0.875rem;
      }

      .success-message {
        color: #4caf50;
        padding: 1rem;
        text-align: center;
        font-weight: 500;
      }

      .inline-spinner {
        display: inline-block;
        margin-right: 0.5rem;
      }

      mat-card-content {
        padding-top: 1rem;
      }
    `,
  ],
})
export class LoginPageComponent {
  username = 'demo';
  password = 'demo';

  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  isAuthenticated$: Observable<boolean>;

  constructor(private store: Store, private snackBar: MatSnackBar) {
    this.loading$ = this.store.select(selectAuthLoading);
    this.error$ = this.store.select(selectAuthError);
    this.isAuthenticated$ = this.store.select(selectIsAuthenticated);

    this.error$.subscribe((error) => {
      if (error) {
        this.snackBar.open(error, 'Close', { duration: 3000 });
      }
    });

    this.isAuthenticated$.subscribe((isAuth) => {
      if (isAuth) {
        this.snackBar.open('Login successful!', 'Close', { duration: 2000 });
      }
    });
  }

  onSubmit(): void {
    this.store.dispatch(login({ username: this.username, password: this.password }));
  }
}

