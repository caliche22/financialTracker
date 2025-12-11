import { type FormEvent, useState, useEffect } from "react";
import { useAuth } from "../store/auth/authContext";
import { useNavigate } from "react-router-dom";
import "./loginPage.css";

export const LoginPage = () => {
    const { login, loading, error, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("demo@finance.com");
    const [password, setPassword] = useState("123456");

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/dashboard");
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        await login(email, password);
    };

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <div className="login-header">
                    <h1 className="login-title">Personal Finance Tracker</h1>
                    <p className="login-subtitle">
                        Inicia sesión para ver tu panel financiero
                    </p>
                </div>

                <label className="form-group">
                    <span className="form-label">Email</span>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="form-input"
                    />
                </label>

                <label className="form-group">
                    <span className="form-label">Password</span>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="form-input"
                    />
                </label>

                {error && <div className="error-message">{error}</div>}

                <button type="submit" disabled={loading} className="submit-button">
                    {loading ? "Entrando..." : "Entrar"}
                </button>

                <p className="login-tip">
                    💡 Tip: usa el email por defecto y su contraseña para esta versión
                    demo
                </p>
            </form>
        </div>
    );
};
