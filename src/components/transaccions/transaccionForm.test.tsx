import { render, screen, fireEvent } from '@testing-library/react';
import { TransactionForm } from './transaccionForm';
import type { Transaction } from '../../types/transaccionType';

describe('TransactionForm', () => {
    const mockOnSubmit = jest.fn();
    const mockOnCancel = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('Create Mode', () => {
        it('should render create form with title', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            expect(screen.getByText(/Nueva Transacción/i)).toBeInTheDocument();
        });

        it('should render all form fields', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            expect(screen.getByLabelText(/Título/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/Monto/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/Tipo/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/Categoría/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/Fecha/i)).toBeInTheDocument();
        });

        it('should have submit button with correct text', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            expect(screen.getByRole('button', { name: /Agregar/i })).toBeInTheDocument();
        });

        it('should have cancel button', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            expect(screen.getByRole('button', { name: /Cancelar/i })).toBeInTheDocument();
        });

        it('should call onCancel when cancel button is clicked', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const cancelButton = screen.getByRole('button', { name: /Cancelar/i });
            fireEvent.click(cancelButton);

            expect(mockOnCancel).toHaveBeenCalledTimes(1);
        });

        it('should have close button in header', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const closeButton = screen.getByText('×');
            expect(closeButton).toBeInTheDocument();
        });

        it('should call onCancel when header close button is clicked', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const closeButton = screen.getByText('×');
            fireEvent.click(closeButton);

            expect(mockOnCancel).toHaveBeenCalledTimes(1);
        });

        it('should allow typing in title field', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const titleInput = screen.getByLabelText(/Título/i) as HTMLInputElement;
            fireEvent.change(titleInput, { target: { value: 'Test Transaction' } });

            expect(titleInput.value).toBe('Test Transaction');
        });

        it('should allow typing in amount field', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const amountInput = screen.getByLabelText(/Monto/i) as HTMLInputElement;
            fireEvent.change(amountInput, { target: { value: '100' } });

            expect(amountInput.value).toBe('100');
        });

        it('should allow selecting type', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const typeSelect = screen.getByLabelText(/Tipo/i) as HTMLSelectElement;
            fireEvent.change(typeSelect, { target: { value: 'expense' } });

            expect(typeSelect.value).toBe('expense');
        });

        it('should have default type as income', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const typeSelect = screen.getByLabelText(/Tipo/i) as HTMLSelectElement;
            expect(typeSelect.value).toBe('income');
        });

        it('should have date field', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const dateInput = screen.getByLabelText(/Fecha/i) as HTMLInputElement;
            expect(dateInput).toBeInTheDocument();
            expect(dateInput.type).toBe('date');
        });
    });

    describe('Edit Mode', () => {
        const existingTransaction: Transaction = {
            id: '1',
            title: 'Existing Transaction',
            amount: 500,
            type: 'income',
            category: 'Salary',
            date: '2024-01-15'
        };

        it('should render edit form with correct title', () => {
            render(
                <TransactionForm
                    mode="edit"
                    initialData={existingTransaction}
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            expect(screen.getByText(/Editar Transacción/i)).toBeInTheDocument();
        });

        it('should have submit button with "Guardar" text', () => {
            render(
                <TransactionForm
                    mode="edit"
                    initialData={existingTransaction}
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            expect(screen.getByRole('button', { name: /Guardar/i })).toBeInTheDocument();
        });

        it('should populate form with existing data', () => {
            render(
                <TransactionForm
                    mode="edit"
                    initialData={existingTransaction}
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            expect((screen.getByLabelText(/Título/i) as HTMLInputElement).value).toBe('Existing Transaction');
            expect((screen.getByLabelText(/Monto/i) as HTMLInputElement).value).toBe('500');
            expect((screen.getByLabelText(/Tipo/i) as HTMLSelectElement).value).toBe('income');
            expect((screen.getByLabelText(/Categoría/i) as HTMLSelectElement).value).toBe('Salary');
            expect((screen.getByLabelText(/Fecha/i) as HTMLInputElement).value).toBe('2024-01-15');
        });

        it('should allow changing values in edit mode', () => {
            render(
                <TransactionForm
                    mode="edit"
                    initialData={existingTransaction}
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const titleInput = screen.getByLabelText(/Título/i) as HTMLInputElement;
            fireEvent.change(titleInput, { target: { value: 'Updated Title' } });

            expect(titleInput.value).toBe('Updated Title');
        });
    });

    describe('Responsive Behavior', () => {
        it('should render on mobile viewport', () => {
            global.innerWidth = 375;
            global.dispatchEvent(new Event('resize'));

            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            expect(screen.getByLabelText(/Título/i)).toBeInTheDocument();
        });

        it('should render on desktop viewport', () => {
            global.innerWidth = 1024;
            global.dispatchEvent(new Event('resize'));

            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            expect(screen.getByLabelText(/Título/i)).toBeInTheDocument();
        });
    });

    describe('Form Structure', () => {
        it('should have proper form element', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const form = document.querySelector('form');
            expect(form).toBeInTheDocument();
        });

        it('should have all required fields', () => {
            render(
                <TransactionForm
                    mode="create"
                    onSubmit={mockOnSubmit}
                    onCancel={mockOnCancel}
                />
            );

            const titleInput = screen.getByLabelText(/Título/i);
            const amountInput = screen.getByLabelText(/Monto/i);

            expect(titleInput).toBeRequired();
            expect(amountInput).toBeRequired();
        });
    });
});
