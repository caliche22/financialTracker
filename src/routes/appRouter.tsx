import { Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "../pages/logingPage";
import { DashboardPage } from "../pages/dashboardPage";
import { ProtectedRoute } from "./protectedRoute";

export const AppRouter = () => {
    return (
        <Routes>
            {/* Ruta pública */}
            <Route path="/login" element={<LoginPage />} />

            {/* Rutas privadas */}
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardPage />} />
            </Route>

            {/* Cualquier otra ruta redirige a login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
};
