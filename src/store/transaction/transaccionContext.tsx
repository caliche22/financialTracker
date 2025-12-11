import React, {
    createContext,
    useContext,
    useEffect,
    useReducer,
} from "react";
import {
    transactionsInitialState,
    transactionsReducer,
} from "./transaccionReducer";
import type { TransactionsState } from "./transaccionTypes";
import {
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
} from "../../services/transaccionApi";
import type { TransactionType } from "../../types/transaccionType";

interface TransactionsContextValue extends TransactionsState {
    fetchTransactions: () => Promise<void>;
    addTransaction: (input: {
        title: string;
        amount: number;
        type: TransactionType;
        category: string;
        date: string;
    }) => Promise<void>;
    editTransaction: (input: {
        id: string;
        title: string;
        amount: number;
        type: TransactionType;
        category: string;
        date: string;
    }) => Promise<void>;
    removeTransaction: (id: string) => Promise<void>;
}

const TransactionsContext = createContext<
    TransactionsContextValue | undefined
>(undefined);

export const TransactionsProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [state, dispatch] = useReducer(
        transactionsReducer,
        transactionsInitialState
    );

    const fetchTransactions = async () => {
        dispatch({ type: "FETCH_REQUEST" });
        try {
            const data = await getTransactions();
            dispatch({ type: "FETCH_SUCCESS", payload: data });
        } catch (error: any) {
            dispatch({
                type: "FETCH_FAILURE",
                payload: error?.message ?? "Error al cargar transacciones",
            });
        }
    };

    const addTransaction: TransactionsContextValue["addTransaction"] =
        async (input) => {
            try {
                const created = await createTransaction(input);
                dispatch({ type: "ADD_SUCCESS", payload: created });
            } catch (error) {
                // Error handling could be added here if needed
            }
        };

    const editTransaction: TransactionsContextValue["editTransaction"] =
        async (input) => {
            try {
                const updated = await updateTransaction(input);
                dispatch({ type: "UPDATE_SUCCESS", payload: updated });
            } catch (error) {
                // Error handling could be added here if needed
            }
        };

    const removeTransaction: TransactionsContextValue["removeTransaction"] =
        async (id) => {
            try {
                await deleteTransaction(id);
                dispatch({ type: "DELETE_SUCCESS", payload: id });
            } catch (error) {
                // manejar error
            }
        };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const value: TransactionsContextValue = {
        ...state,
        fetchTransactions,
        addTransaction,
        editTransaction,
        removeTransaction,
    };

    return (
        <TransactionsContext.Provider value={value}>
            {children}
        </TransactionsContext.Provider>
    );
};

export const useTransactions = () => {
    const ctx = useContext(TransactionsContext);
    if (!ctx) {
        throw new Error(
            "useTransactions must be used within a TransactionsProvider"
        );
    }
    return ctx;
};
