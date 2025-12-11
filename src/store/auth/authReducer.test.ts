import { authReducer, authInitialState } from './authReducer';
import type { AuthAction } from './authTypes';

describe('authReducer', () => {
    it('should return initial state', () => {
        const state = authReducer(authInitialState, {} as AuthAction);
        expect(state).toEqual(authInitialState);
    });

    it('should handle LOGIN_REQUEST', () => {
        const action: AuthAction = { type: 'LOGIN_REQUEST' };
        const state = authReducer(authInitialState, action);

        expect(state.loading).toBe(true);
        expect(state.error).toBeNull();
    });

    it('should handle LOGIN_SUCCESS', () => {
        const action: AuthAction = {
            type: 'LOGIN_SUCCESS',
            payload: {
                token: 'test-token',
                user: { email: 'test@example.com' }
            }
        };
        const state = authReducer(authInitialState, action);

        expect(state.loading).toBe(false);
        expect(state.isAuthenticated).toBe(true);
        expect(state.token).toBe('test-token');
        expect(state.user).toEqual({ email: 'test@example.com' });
        expect(state.error).toBeNull();
    });

    it('should handle LOGIN_FAILURE', () => {
        const action: AuthAction = {
            type: 'LOGIN_FAILURE',
            payload: 'Invalid credentials'
        };
        const state = authReducer(authInitialState, action);

        expect(state.loading).toBe(false);
        expect(state.isAuthenticated).toBe(false);
        expect(state.error).toBe('Invalid credentials');
    });

    it('should handle LOGOUT', () => {
        const authenticatedState = {
            isAuthenticated: true,
            token: 'test-token',
            user: { email: 'test@example.com' },
            loading: false,
            error: null
        };

        const action: AuthAction = { type: 'LOGOUT' };
        const state = authReducer(authenticatedState, action);

        expect(state).toEqual(authInitialState);
        expect(state.isAuthenticated).toBe(false);
        expect(state.token).toBeNull();
        expect(state.user).toBeNull();
    });
});
