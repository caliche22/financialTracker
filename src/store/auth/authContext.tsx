import React, {
    createContext,
    useContext,
    useEffect,
    useReducer,
} from "react";
import { authInitialState, authReducer } from "./authReducer";
import type { AuthState } from "./authTypes";
import { loginApi } from "../../services/authApi";

interface AuthContextValue extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(authReducer, authInitialState);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const email = localStorage.getItem("email");

        if (token && email) {
            dispatch({
                type: "LOGIN_SUCCESS",
                payload: { token, user: { email } },
            });
        }
    }, []);

    const login = async (email: string, password: string) => {
        dispatch({ type: "LOGIN_REQUEST" });

        try {
            const response = await loginApi({ email, password });

            localStorage.setItem("token", response.token);
            localStorage.setItem("email", response.user.email);

            dispatch({
                type: "LOGIN_SUCCESS",
                payload: { token: response.token, user: response.user },
            });
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error al iniciar sesión";
            dispatch({
                type: "LOGIN_FAILURE",
                payload: errorMessage,
            });
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        dispatch({ type: "LOGOUT" });
    };

    const value: AuthContextValue = {
        ...state,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return ctx;
};
