import { transactionsReducer, transactionsInitialState } from './transaccionReducer';
import type { TransactionsAction } from './transaccionTypes';
import type { Transaction } from '../../types/transaccionType';

describe('transactionsReducer', () => {
    const mockTransaction: Transaction = {
        id: '1',
        title: 'Test Transaction',
        amount: 100,
        type: 'income',
        category: 'Salary',
        date: '2024-01-01'
    };

    it('should return initial state', () => {
        const state = transactionsReducer(transactionsInitialState, {} as TransactionsAction);
        expect(state).toEqual(transactionsInitialState);
    });

    it('should handle FETCH_REQUEST', () => {
        const action: TransactionsAction = { type: 'FETCH_REQUEST' };
        const state = transactionsReducer(transactionsInitialState, action);

        expect(state.loading).toBe(true);
        expect(state.error).toBeNull();
    });

    it('should handle FETCH_SUCCESS', () => {
        const transactions: Transaction[] = [mockTransaction];
        const action: TransactionsAction = {
            type: 'FETCH_SUCCESS',
            payload: transactions
        };
        const state = transactionsReducer(transactionsInitialState, action);

        expect(state.loading).toBe(false);
        expect(state.items).toEqual(transactions);
        expect(state.error).toBeNull();
    });

    it('should handle FETCH_FAILURE', () => {
        const action: TransactionsAction = {
            type: 'FETCH_FAILURE',
            payload: 'Failed to fetch'
        };
        const state = transactionsReducer(transactionsInitialState, action);

        expect(state.loading).toBe(false);
        expect(state.error).toBe('Failed to fetch');
    });

    it('should handle ADD_SUCCESS', () => {
        const action: TransactionsAction = {
            type: 'ADD_SUCCESS',
            payload: mockTransaction
        };
        const state = transactionsReducer(transactionsInitialState, action);

        expect(state.items).toHaveLength(1);
        expect(state.items[0]).toEqual(mockTransaction);
    });

    it('should handle UPDATE_SUCCESS', () => {
        const initialState = {
            ...transactionsInitialState,
            items: [mockTransaction]
        };

        const updatedTransaction: Transaction = {
            ...mockTransaction,
            title: 'Updated Transaction',
            amount: 200
        };

        const action: TransactionsAction = {
            type: 'UPDATE_SUCCESS',
            payload: updatedTransaction
        };
        const state = transactionsReducer(initialState, action);

        expect(state.items).toHaveLength(1);
        expect(state.items[0]).toEqual(updatedTransaction);
    });

    it('should handle DELETE_SUCCESS', () => {
        const initialState = {
            ...transactionsInitialState,
            items: [mockTransaction]
        };

        const action: TransactionsAction = {
            type: 'DELETE_SUCCESS',
            payload: '1'
        };
        const state = transactionsReducer(initialState, action);

        expect(state.items).toHaveLength(0);
    });

    it('should not update transaction if ID does not match', () => {
        const initialState = {
            ...transactionsInitialState,
            items: [mockTransaction]
        };

        const updatedTransaction: Transaction = {
            id: '999',
            title: 'Different Transaction',
            amount: 200,
            type: 'expense',
            category: 'Food',
            date: '2024-01-02'
        };

        const action: TransactionsAction = {
            type: 'UPDATE_SUCCESS',
            payload: updatedTransaction
        };
        const state = transactionsReducer(initialState, action);

        expect(state.items[0]).toEqual(mockTransaction);
    });
});
