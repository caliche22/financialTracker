import type {
    TransactionsAction,
    TransactionsState,
} from "./transaccionTypes";

export const transactionsInitialState: TransactionsState = {
    items: [],
    loading: false,
    error: null,
};

export function transactionsReducer(
    state: TransactionsState,
    action: TransactionsAction
): TransactionsState {
    switch (action.type) {
        case "FETCH_REQUEST":
            return { ...state, loading: true, error: null };

        case "FETCH_SUCCESS":
            return { ...state, loading: false, items: action.payload };

        case "FETCH_FAILURE":
            return { ...state, loading: false, error: action.payload };

        case "ADD_SUCCESS":
            return { ...state, items: [...state.items, action.payload] };

        case "UPDATE_SUCCESS":
            return {
                ...state,
                items: state.items.map((t) =>
                    t.id === action.payload.id ? action.payload : t
                ),
            };

        case "DELETE_SUCCESS":
            return {
                ...state,
                items: state.items.filter((t) => t.id !== action.payload),
            };

        default:
            return state;
    }
}
