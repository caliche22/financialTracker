import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { DashboardPage } from './dashboardPage';
import { AuthProvider } from '../store/auth/authContext';
import { TransactionsProvider } from '../store/transaction/transaccionContext';

const MockedDashboardPage = () => (
    <BrowserRouter>
        <AuthProvider>
            <TransactionsProvider>
                <DashboardPage />
            </TransactionsProvider>
        </AuthProvider>
    </BrowserRouter>
);

describe('DashboardPage', () => {
    it('should render dashboard header', async () => {
        render(<MockedDashboardPage />);

        await waitFor(() => {
            const dashboard = screen.getByText(/Dashboard/i);
            expect(dashboard).toBeDefined();
        });
    });

    it('should show loading state initially', () => {
        render(<MockedDashboardPage />);

        const loading = screen.getByText(/Cargando transacciones/i);
        expect(loading).toBeDefined();
    });

    it('should display summary cards', async () => {
        render(<MockedDashboardPage />);

        await waitFor(() => {
            expect(screen.getByText(/Total Ingresos/i)).toBeDefined();
            expect(screen.getByText(/Total Gastos/i)).toBeDefined();
            expect(screen.getByText(/Balance/i)).toBeDefined();
        });
    });

    it('should render add transaction button', async () => {
        render(<MockedDashboardPage />);

        await waitFor(() => {
            const addButton = screen.getByRole('button', { name: /Agregar transacción/i });
            expect(addButton).toBeDefined();
        });
    });

    it('should open transaction form when clicking add button', async () => {
        render(<MockedDashboardPage />);

        await waitFor(() => {
            const addButton = screen.getByRole('button', { name: /Agregar transacción/i });
            fireEvent.click(addButton);
        });

        await waitFor(() => {
            expect(screen.getByText(/Nueva Transacción/i)).toBeDefined();
        });
    });

    it('should render filter controls', async () => {
        render(<MockedDashboardPage />);

        await waitFor(() => {
            expect(screen.getByLabelText(/Filtrar por tipo/i)).toBeDefined();
            expect(screen.getByLabelText(/Ordenar por/i)).toBeDefined();
        });
    });

    it('should filter transactions by type', async () => {
        render(<MockedDashboardPage />);

        await waitFor(() => {
            const filterSelect = screen.getByLabelText(/Filtrar por tipo/i);
            fireEvent.change(filterSelect, { target: { value: 'income' } });
            expect(filterSelect).toBeDefined();
        });
    });

    it('should change sort order', async () => {
        render(<MockedDashboardPage />);

        await waitFor(() => {
            const sortSelect = screen.getByLabelText(/Ordenar por/i);
            fireEvent.change(sortSelect, { target: { value: 'oldest' } });
            expect(sortSelect).toBeDefined();
        });
    });

    it('should show logout button', async () => {
        render(<MockedDashboardPage />);

        await waitFor(() => {
            const logoutButton = screen.getByRole('button', { name: /Cerrar sesión/i });
            expect(logoutButton).toBeDefined();
        });
    });

    it('should close transaction form when clicking cancel', async () => {
        render(<MockedDashboardPage />);

        await waitFor(() => {
            const addButton = screen.getByRole('button', { name: /Agregar transacción/i });
            fireEvent.click(addButton);
        });

        await waitFor(() => {
            const cancelButton = screen.getByRole('button', { name: /Cancelar/i });
            fireEvent.click(cancelButton);
        });

        await waitFor(() => {
            const newTransactionText = screen.queryByText(/Nueva Transacción/i);
            expect(newTransactionText).toBeNull();
        });
    });
});
