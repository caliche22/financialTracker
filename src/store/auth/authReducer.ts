import type { AuthAction, AuthState } from "./authTypes";

export const authInitialState: AuthState = {
    isAuthenticated: false,
    user: null,
    token: null,
    loading: false,
    error: null,
};

export function authReducer(
    state: AuthState,
    action: AuthAction
): AuthState {
    switch (action.type) {
        case "LOGIN_REQUEST":
            return { ...state, loading: true, error: null };
        case "LOGIN_SUCCESS":
            return {
                ...state,
                loading: false,
                isAuthenticated: true,
                user: action.payload.user,
                token: action.payload.token,
            };
        case "LOGIN_FAILURE":
            return { ...state, loading: false, error: action.payload };
        case "LOGOUT":
            return { ...authInitialState };
        default:
            return state;
    }
}
