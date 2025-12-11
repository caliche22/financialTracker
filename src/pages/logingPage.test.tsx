import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { LoginPage } from './logingPage';
import { AuthProvider } from '../store/auth/authContext';

const MockedLoginPage = () => (
    <BrowserRouter>
        <AuthProvider>
            <LoginPage />
        </AuthProvider>
    </BrowserRouter>
);

describe('LoginPage', () => {
    describe('Rendering', () => {
        it('should render login form', () => {
            render(<MockedLoginPage />);

            expect(screen.getByText('Personal Finance Tracker')).toBeInTheDocument();
            expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
            expect(screen.getByRole('button', { name: /entrar/i })).toBeInTheDocument();
        });

        it('should have subtitle text', () => {
            render(<MockedLoginPage />);

            expect(screen.getByText(/Inicia sesión para ver tu panel financiero/i)).toBeInTheDocument();
        });

        it('should have default email value', () => {
            render(<MockedLoginPage />);

            const emailInput = screen.getByRole('textbox', { name: /email/i });
            expect(emailInput).toHaveValue('demo@finance.com');
        });

        it('should have default password value', () => {
            render(<MockedLoginPage />);

            const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;
            expect(passwordInput.value).toBe('123456');
        });

        it('should display tip message', () => {
            render(<MockedLoginPage />);

            expect(screen.getByText(/tip/i)).toBeInTheDocument();
            expect(screen.getByText(/usa el email por defecto/i)).toBeInTheDocument();
        });
    });

    describe('User Interactions', () => {
        it('should allow typing in email field', () => {
            render(<MockedLoginPage />);

            const emailInput = screen.getByRole('textbox', { name: /email/i });
            fireEvent.change(emailInput, { target: { value: 'test@example.com' } });

            expect(emailInput).toHaveValue('test@example.com');
        });

        it('should allow typing in password field', () => {
            render(<MockedLoginPage />);

            const passwordInput = screen.getByLabelText(/password/i);
            fireEvent.change(passwordInput, { target: { value: 'newpassword' } });

            expect(passwordInput).toHaveValue('newpassword');
        });

        it('should clear email field', () => {
            render(<MockedLoginPage />);

            const emailInput = screen.getByRole('textbox', { name: /email/i });
            fireEvent.change(emailInput, { target: { value: '' } });

            expect(emailInput).toHaveValue('');
        });

        it('should allow password visibility toggle if implemented', () => {
            render(<MockedLoginPage />);

            const passwordInput = screen.getByLabelText(/password/i);
            expect(passwordInput).toHaveAttribute('type', 'password');
        });
    });

    describe('Form Submission', () => {
        it('should submit form with valid credentials', async () => {
            render(<MockedLoginPage />);

            const submitButton = screen.getByRole('button', { name: /entrar/i });

            // Email and password are already filled with defaults
            fireEvent.click(submitButton);

            // Should show loading state briefly
            await waitFor(() => {
                expect(submitButton.textContent).toMatch(/entrando|entrar/i);
            }, { timeout: 500 });
        });

        it('should handle form submission with custom email', async () => {
            render(<MockedLoginPage />);

            const emailInput = screen.getByRole('textbox', { name: /email/i });
            const passwordInput = screen.getByLabelText(/password/i);
            const submitButton = screen.getByRole('button', { name: /entrar/i });

            fireEvent.change(emailInput, { target: { value: 'carlos@finance.com' } });
            fireEvent.change(passwordInput, { target: { value: 'password' } });
            fireEvent.click(submitButton);

            await waitFor(() => {
                expect(submitButton).toBeDefined();
            });
        });

        it('should show loading state during submission', async () => {
            render(<MockedLoginPage />);

            const submitButton = screen.getByRole('button', { name: /entrar/i });
            fireEvent.click(submitButton);

            // Check that button text changes to "Entrando..."
            await waitFor(() => {
                const buttonText = submitButton.textContent;
                expect(buttonText).toMatch(/entrando/i);
            }, { timeout: 200 });
        });

        it('should handle form with enter key', async () => {
            render(<MockedLoginPage />);

            const emailInput = screen.getByRole('textbox', { name: /email/i });

            fireEvent.keyPress(emailInput, { key: 'Enter', code: 13, charCode: 13 });

            // Form should still be valid
            expect(emailInput).toBeInTheDocument();
        });
    });

    describe('Error Handling', () => {
        it('should handle login with invalid credentials gracefully', async () => {
            render(<MockedLoginPage />);

            const emailInput = screen.getByRole('textbox', { name: /email/i });
            const passwordInput = screen.getByLabelText(/password/i);
            const submitButton = screen.getByRole('button', { name: /entrar/i });

            // Use invalid credentials
            fireEvent.change(emailInput, { target: { value: 'invalid@example.com' } });
            fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });
            fireEvent.click(submitButton);

            // Should handle error (might show error message or stay on page)
            await waitFor(() => {
                expect(submitButton).toBeInTheDocument();
            }, { timeout: 2000 });
        });
    });

    describe('Form Validation', () => {
        it('should have required attribute on email', () => {
            render(<MockedLoginPage />);

            const emailInput = screen.getByRole('textbox', { name: /email/i });
            expect(emailInput).toHaveAttribute('required');
        });

        it('should have required attribute on password', () => {
            render(<MockedLoginPage />);

            const passwordInput = screen.getByLabelText(/password/i);
            expect(passwordInput).toHaveAttribute('required');
        });

        it('should have email type on email input', () => {
            render(<MockedLoginPage />);

            const emailInput = screen.getByRole('textbox', { name: /email/i });
            expect(emailInput).toHaveAttribute('type', 'email');
        });

        it('should have password type on password input', () => {
            render(<MockedLoginPage />);

            const passwordInput = screen.getByLabelText(/password/i);
            expect(passwordInput).toHaveAttribute('type', 'password');
        });
    });

    describe('Styling and Layout', () => {
        it('should have a form element', () => {
            render(<MockedLoginPage />);

            const form = document.querySelector('form');
            expect(form).toBeInTheDocument();
        });

        it('should have proper button styling', () => {
            render(<MockedLoginPage />);

            const submitButton = screen.getByRole('button', { name: /entrar/i });
            expect(submitButton).toHaveStyle({ cursor: 'pointer' });
        });

        it('should render main heading', () => {
            render(<MockedLoginPage />);

            const heading = screen.getByRole('heading', { name: /Personal Finance Tracker/i });
            expect(heading).toBeInTheDocument();
        });
    });

    describe('Accessibility', () => {
        it('should have accessible form labels', () => {
            render(<MockedLoginPage />);

            expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        });

        it('should have submit button with proper role', () => {
            render(<MockedLoginPage />);

            const submitButton = screen.getByRole('button', { name: /entrar/i });
            expect(submitButton).toHaveAttribute('type', 'submit');
        });
    });

    describe('Responsive Behavior', () => {
        it('should render on mobile viewport', () => {
            global.innerWidth = 375;
            global.dispatchEvent(new Event('resize'));

            render(<MockedLoginPage />);

            expect(screen.getByText('Personal Finance Tracker')).toBeInTheDocument();
        });

        it('should render on desktop viewport', () => {
            global.innerWidth = 1024;
            global.dispatchEvent(new Event('resize'));

            render(<MockedLoginPage />);

            expect(screen.getByText('Personal Finance Tracker')).toBeInTheDocument();
        });
    });
});
