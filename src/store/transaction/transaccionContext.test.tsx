import { render, screen, waitFor } from '@testing-library/react';
import { TransactionsProvider, useTransactions } from './transaccionContext';
import { useEffect } from 'react';

// Test component to access context
const TestComponent = ({ onContextReceived }: { onContextReceived: (ctx: any) => void }) => {
    const context = useTransactions();

    useEffect(() => {
        onContextReceived(context);
    }, [context, onContextReceived]);

    return (
        <div>
            <div data-testid="loading">{context.loading ? 'loading' : 'not-loading'}</div>
            <div data-testid="error">{context.error || 'no-error'}</div>
            <div data-testid="items-count">{context.items.length}</div>
        </div>
    );
};

describe('TransactionsContext', () => {
    it('should provide initial state', () => {
        const onContextReceived = jest.fn();

        render(
            <TransactionsProvider>
                <TestComponent onContextReceived={onContextReceived} />
            </TransactionsProvider>
        );

        expect(onContextReceived).toHaveBeenCalled();
        const context = onContextReceived.mock.calls[0][0];

        expect(context).toHaveProperty('items');
        expect(context).toHaveProperty('loading');
        expect(context).toHaveProperty('error');
        expect(context).toHaveProperty('fetchTransactions');
        expect(context).toHaveProperty('addTransaction');
        expect(context).toHaveProperty('editTransaction');
        expect(context).toHaveProperty('removeTransaction');
    });

    it('should start loading transactions on mount', async () => {
        render(
            <TransactionsProvider>
                <TestComponent onContextReceived={jest.fn()} />
            </TransactionsProvider>
        );

        // Initially loading
        expect(screen.getByTestId('loading')).toHaveTextContent('loading');

        // After loading completes
        await waitFor(() => {
            expect(screen.getByTestId('loading')).toHaveTextContent('not-loading');
        }, { timeout: 3000 });
    });

    it('should load transactions successfully', async () => {
        render(
            <TransactionsProvider>
                <TestComponent onContextReceived={jest.fn()} />
            </TransactionsProvider>
        );

        await waitFor(() => {
            const itemsCount = screen.getByTestId('items-count');
            expect(parseInt(itemsCount.textContent || '0')).toBeGreaterThan(0);
        }, { timeout: 3000 });
    });

    it('should provide error as null initially', () => {
        render(
            <TransactionsProvider>
                <TestComponent onContextReceived={jest.fn()} />
            </TransactionsProvider>
        );

        expect(screen.getByTestId('error')).toHaveTextContent('no-error');
    });

    it('should throw error when used outside provider', () => {
        // Suppress console.error for this test
        const originalError = console.error;
        console.error = jest.fn();

        expect(() => {
            render(<TestComponent onContextReceived={jest.fn()} />);
        }).toThrow('useTransactions must be used within a TransactionsProvider');

        console.error = originalError;
    });

    it('should provide all CRUD functions', () => {
        const onContextReceived = jest.fn();

        render(
            <TransactionsProvider>
                <TestComponent onContextReceived={onContextReceived} />
            </TransactionsProvider>
        );

        const context = onContextReceived.mock.calls[0][0];

        expect(typeof context.fetchTransactions).toBe('function');
        expect(typeof context.addTransaction).toBe('function');
        expect(typeof context.editTransaction).toBe('function');
        expect(typeof context.removeTransaction).toBe('function');
    });
});
