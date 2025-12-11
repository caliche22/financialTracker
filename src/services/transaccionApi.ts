import type { Transaction, TransactionType } from "../types/transaccionType";

let fakeDb: Transaction[] = [
    {
        id: "1",
        title: "Salary",
        amount: 3000,
        type: "income",
        category: "Job",
        date: new Date().toISOString(),
    },
    {
        id: "2",
        title: "Groceries",
        amount: 150,
        type: "expense",
        category: "Food",
        date: new Date().toISOString(),
    },
];

export async function getTransactions(): Promise<Transaction[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([...fakeDb]);
        }, 500);
    });
}

type CreateTransactionInput = {
    title: string;
    amount: number;
    type: TransactionType;
    category: string;
    date: string;
};

export async function createTransaction(
    data: CreateTransactionInput
): Promise<Transaction> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newTx: Transaction = {
                id: crypto.randomUUID(),
                ...data,
            };
            fakeDb.push(newTx);
            resolve(newTx);
        }, 500);
    });
}

type UpdateTransactionInput = {
    id: string;
    title: string;
    amount: number;
    type: TransactionType;
    category: string;
    date: string;
};

export async function updateTransaction(
    data: UpdateTransactionInput
): Promise<Transaction> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const index = fakeDb.findIndex((t) => t.id === data.id);
            if (index === -1) {
                reject(new Error("Transacción no encontrada"));
                return;
            }
            fakeDb[index] = { ...data };
            resolve(fakeDb[index]);
        }, 500);
    });
}

export async function deleteTransaction(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const index = fakeDb.findIndex((t) => t.id === id);
            if (index === -1) {
                reject(new Error("Transacción no encontrada"));
                return;
            }
            fakeDb.splice(index, 1);
            resolve();
        }, 500);
    });
}
