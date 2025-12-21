import { authReducer, initialState } from './auth.reducer';
import * as AuthActions from './auth.actions';

describe('AuthReducer', () => {
  describe('loginSuccess', () => {
    it('should store tokens on login success', () => {
      const action = AuthActions.loginSuccess({
        access: 'access_token_123',
        refresh: 'refresh_token_456',
      });
      const newState = authReducer(initialState, action);

      expect(newState.access).toBe('access_token_123');
      expect(newState.refresh).toBe('refresh_token_456');
      expect(newState.loading).toBe(false);
      expect(newState.error).toBe(null);
    });
  });

  describe('loginFailure', () => {
    it('should store error on login failure', () => {
      const action = AuthActions.loginFailure({ error: 'Invalid credentials' });
      const newState = authReducer(
        { ...initialState, loading: true },
        action
      );

      expect(newState.error).toBe('Invalid credentials');
      expect(newState.loading).toBe(false);
      expect(newState.access).toBe(null);
    });
  });

  describe('login', () => {
    it('should set loading to true on login', () => {
      const action = AuthActions.login({ username: 'test', password: 'test' });
      const newState = authReducer(initialState, action);

      expect(newState.loading).toBe(true);
      expect(newState.error).toBe(null);
    });
  });

  describe('logout', () => {
    it('should reset state to initial on logout', () => {
      const loggedInState = {
        access: 'access_token',
        refresh: 'refresh_token',
        loading: false,
        error: null,
      };
      const action = AuthActions.logout();
      const newState = authReducer(loggedInState, action);

      expect(newState).toEqual(initialState);
    });
  });
});

