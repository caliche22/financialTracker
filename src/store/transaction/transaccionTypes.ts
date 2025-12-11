import type { Transaction } from "../../types/transaccionType";

export interface TransactionsState {
    items: Transaction[];
    loading: boolean;
    error: string | null;
}

export type TransactionsAction =
    | { type: "FETCH_REQUEST" }
    | { type: "FETCH_SUCCESS"; payload: Transaction[] }
    | { type: "FETCH_FAILURE"; payload: string }
    | { type: "ADD_SUCCESS"; payload: Transaction }
    | { type: "UPDATE_SUCCESS"; payload: Transaction }
    | { type: "DELETE_SUCCESS"; payload: string };
