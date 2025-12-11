import {
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction
} from './transaccionApi';
import type { TransactionType } from '../types/transaccionType';

describe('transaccionApi', () => {
    describe('getTransactions', () => {
        it('should return array of transactions', async () => {
            const result = await getTransactions();

            expect(Array.isArray(result)).toBe(true);
            expect(result.length).toBeGreaterThan(0);
        });

        it('should return transactions with correct structure', async () => {
            const result = await getTransactions();
            const transaction = result[0];

            expect(transaction).toHaveProperty('id');
            expect(transaction).toHaveProperty('title');
            expect(transaction).toHaveProperty('amount');
            expect(transaction).toHaveProperty('type');
            expect(transaction).toHaveProperty('category');
            expect(transaction).toHaveProperty('date');
        });

        it('should have both income and expense types', async () => {
            const result = await getTransactions();

            const hasIncome = result.some(t => t.type === 'income');
            const hasExpense = result.some(t => t.type === 'expense');

            expect(hasIncome).toBe(true);
            expect(hasExpense).toBe(true);
        });
    });

    describe('createTransaction', () => {
        it('should create a new transaction with generated ID', async () => {
            const newTransaction = {
                title: 'Test Transaction',
                amount: 100,
                type: 'income' as TransactionType,
                category: 'Test',
                date: '2024-01-01'
            };

            const result = await createTransaction(newTransaction);

            expect(result).toHaveProperty('id');
            expect(result.title).toBe(newTransaction.title);
            expect(result.amount).toBe(newTransaction.amount);
            expect(result.type).toBe(newTransaction.type);
        });

        it('should generate unique IDs for different transactions', async () => {
            const transaction1 = await createTransaction({
                title: 'Transaction 1',
                amount: 100,
                type: 'income',
                category: 'Test',
                date: '2024-01-01'
            });

            const transaction2 = await createTransaction({
                title: 'Transaction 2',
                amount: 200,
                type: 'expense',
                category: 'Test',
                date: '2024-01-02'
            });

            expect(transaction1.id).not.toBe(transaction2.id);
        });
    });

    describe('updateTransaction', () => {
        it('should return updated transaction with correct data', async () => {
            // First create a transaction
            const created = await createTransaction({
                title: 'Original Title',
                amount: 300,
                type: 'expense',
                category: 'Original Category',
                date: '2024-01-01'
            });

            // Then update it
            const updateData = {
                id: created.id,
                title: 'Updated Title',
                amount: 500,
                type: 'expense' as TransactionType,
                category: 'Updated Category',
                date: '2024-02-01'
            };

            const result = await updateTransaction(updateData);

            expect(result.id).toBe(updateData.id);
            expect(result.title).toBe(updateData.title);
            expect(result.amount).toBe(updateData.amount);
        });

        it('should reject when updating non-existent transaction', async () => {
            await expect(updateTransaction({
                id: 'non-existent-id',
                title: 'Test',
                amount: 100,
                type: 'income',
                category: 'Test',
                date: '2024-01-01'
            })).rejects.toThrow('Transacción no encontrada');
        });
    });

    describe('deleteTransaction', () => {
        it('should delete an existing transaction', async () => {
            // First create a transaction
            const created = await createTransaction({
                title: 'To Delete',
                amount: 100,
                type: 'income',
                category: 'Test',
                date: '2024-01-01'
            });

            // Then delete it
            await expect(deleteTransaction(created.id)).resolves.toBeUndefined();
        });

        it('should reject when deleting non-existent ID', async () => {
            await expect(deleteTransaction('non-existent-id-999'))
                .rejects
                .toThrow('Transacción no encontrada');
        });
    });

    describe('API delay simulation', () => {
        it('should have simulated delay in getTransactions', async () => {
            const startTime = Date.now();
            await getTransactions();
            const endTime = Date.now();

            expect(endTime - startTime).toBeGreaterThanOrEqual(500);
        });

        it('should have simulated delay in createTransaction', async () => {
            const startTime = Date.now();
            await createTransaction({
                title: 'Test',
                amount: 100,
                type: 'income',
                category: 'Test',
                date: '2024-01-01'
            });
            const endTime = Date.now();

            expect(endTime - startTime).toBeGreaterThanOrEqual(500);
        });
    });
});
