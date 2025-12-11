import React, { useMemo, useState } from "react";
import { useAuth } from "../store/auth/authContext";
import { useTransactions } from "../store/transaction/transaccionContext";
import type { Transaction } from "../types/transaccionType";
import {
    TransactionForm,
    type TransactionFormValues,
} from "../components/transaccions/transaccionForm";
import "./dashboardPage.css";

type FilterType = "all" | "income" | "expense";
type SortOrder = "asc" | "desc";

export const DashboardPage: React.FC = () => {
    const { user, logout } = useAuth();
    const {
        items,
        loading,
        error,
        fetchTransactions,
        addTransaction,
        editTransaction,
        removeTransaction,
    } = useTransactions();

    const [filterType, setFilterType] = useState<FilterType>("all");
    const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

    const [showForm, setShowForm] = useState(false);
    const [formMode, setFormMode] = useState<"create" | "edit">("create");
    const [editingTx, setEditingTx] = useState<Transaction | null>(null);

    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    React.useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const filteredAndSorted = useMemo(() => {
        let data = [...items];

        if (filterType !== "all") {
            data = data.filter((t) => t.type === filterType);
        }

        data.sort((a, b) => {
            const da = new Date(a.date).getTime();
            const db = new Date(b.date).getTime();
            return sortOrder === "asc" ? da - db : db - da;
        });

        return data;
    }, [items, filterType, sortOrder]);

    const { totalIncome, totalExpense, net } = useMemo(() => {
        const income = items
            .filter((t) => t.type === "income")
            .reduce((sum, t) => sum + t.amount, 0);

        const expense = items
            .filter((t) => t.type === "expense")
            .reduce((sum, t) => sum + t.amount, 0);

        return {
            totalIncome: income,
            totalExpense: expense,
            net: income - expense,
        };
    }, [items]);

    const openCreateForm = () => {
        setFormMode("create");
        setEditingTx(null);
        setShowForm(true);
    };

    const openEditForm = (tx: Transaction) => {
        setFormMode("edit");
        setEditingTx(tx);
        setShowForm(true);
    };

    const handleDelete = async (tx: Transaction) => {
        if (window.confirm(`¿Eliminar transacción "${tx.title}"?`)) {
            await removeTransaction(tx.id);
        }
    };

    const handleFormSubmit = async (values: TransactionFormValues) => {
        if (formMode === "create") {
            await addTransaction({
                title: values.title,
                amount: values.amount,
                type: values.type,
                category: values.category,
                date: values.date,
            });
        } else if (formMode === "edit" && editingTx) {
            await editTransaction({
                id: editingTx.id,
                title: values.title,
                amount: values.amount,
                type: values.type,
                category: values.category,
                date: values.date,
            });
        }
        setShowForm(false);
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div>
                    <h1>Personal Finance Tracker</h1>
                    <p>Controla tus ingresos y gastos</p>
                </div>
                <div className="header-user-section">
                    <div className="user-avatar">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                    </div>
                    <span className="header-user-email">{user?.email}</span>
                    <button onClick={logout} className="logout-button">
                        Cerrar sesión
                    </button>
                </div>
            </header>

            <main className="dashboard-main">
                {/* Summary */}
                <section className="summary-section">
                    <SummaryCard
                        label="Total ingresos"
                        value={totalIncome}
                        color="#16a34a"
                    />
                    <SummaryCard
                        label="Total gastos"
                        value={totalExpense}
                        color="#dc2626"
                    />
                    <SummaryCard
                        label="Balance neto"
                        value={net}
                        color={net >= 0 ? "#16a34a" : "#dc2626"}
                    />
                </section>
                <section className="controls-section">
                    <div className="filter-group">
                        <label className="filter-label">
                            Tipo:
                            <select
                                value={filterType}
                                onChange={(e) =>
                                    setFilterType(e.target.value as FilterType)
                                }
                                className="filter-select"
                            >
                                <option value="all">Todos</option>
                                <option value="income">Ingresos</option>
                                <option value="expense">Gastos</option>
                            </select>
                        </label>

                        <label className="filter-label">
                            Orden:
                            <select
                                value={sortOrder}
                                onChange={(e) =>
                                    setSortOrder(e.target.value as SortOrder)
                                }
                                className="filter-select"
                            >
                                <option value="desc">Más recientes</option>
                                <option value="asc">Más antiguos</option>
                            </select>
                        </label>
                    </div>
                    <button onClick={openCreateForm} className="add-button">
                        + Agregar transacción
                    </button>
                </section>
                <section className="transactions-section">
                    <div className="transactions-header">
                        <h2>Transacciones</h2>
                    </div>
                    {loading && (
                        <div className="loading-state">
                            <div className="loading-spinner" />
                            <p className="loading-text">Cargando transacciones...</p>
                        </div>
                    )}
                    {!loading && error && (
                        <div className="error-state">
                            <div className="error-icon">⚠️</div>
                            <div className="error-content">
                                <p className="error-title">
                                    Error al cargar transacciones
                                </p>
                                <p className="error-description">{error}</p>
                            </div>
                            <button
                                onClick={() => fetchTransactions()}
                                className="retry-button"
                            >
                                🔄 Reintentar
                            </button>
                        </div>
                    )}
                    {!loading &&
                        !error &&
                        filteredAndSorted.length === 0 &&
                        items.length === 0 && (
                            <div className="empty-state">
                                <div className="empty-icon">📊</div>
                                <div className="empty-content">
                                    <p className="empty-title">
                                        No tienes transacciones
                                    </p>
                                    <p className="empty-description">
                                        Comienza agregando tu primera transacción
                                    </p>
                                </div>
                                <button
                                    onClick={openCreateForm}
                                    className="retry-button"
                                >
                                    + Agregar primera transacción
                                </button>
                            </div>
                        )}

                    {/* Filtered Empty State */}
                    {!loading &&
                        !error &&
                        filteredAndSorted.length === 0 &&
                        items.length > 0 && (
                            <div className="empty-state">
                                <div className="filter-empty-icon">🔍</div>
                                <p className="filter-empty-text">
                                    No hay transacciones que coincidan con el filtro
                                </p>
                            </div>
                        )}

                    {/* Mobile: Card layout, Desktop: Table */}
                    {!loading && !error && filteredAndSorted.length > 0 && (
                        <>
                            {isMobile ? (
                                <div className="cards-container">
                                    {filteredAndSorted.map((tx) => (
                                        <TransactionCard
                                            key={tx.id}
                                            tx={tx}
                                            onEdit={openEditForm}
                                            onDelete={handleDelete}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="table-container">
                                    <table className="transactions-table">
                                        <thead>
                                            <tr>
                                                <th>Título</th>
                                                <th>Monto</th>
                                                <th>Tipo</th>
                                                <th>Categoría</th>
                                                <th>Fecha</th>
                                                <th>Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredAndSorted.map((tx) => (
                                                <tr key={tx.id}>
                                                    <td>{tx.title}</td>
                                                    <td>
                                                        {tx.type === "expense"
                                                            ? "-"
                                                            : "+"}
                                                        ${tx.amount.toFixed(2)}
                                                    </td>
                                                    <td>
                                                        <span
                                                            className={`type-badge ${tx.type === "income"
                                                                ? "type-badge-income"
                                                                : "type-badge-expense"
                                                                }`}
                                                        >
                                                            {tx.type === "income"
                                                                ? "Ingreso"
                                                                : "Gasto"}
                                                        </span>
                                                    </td>
                                                    <td>{tx.category}</td>
                                                    <td>
                                                        {new Date(
                                                            tx.date
                                                        ).toLocaleDateString()}
                                                    </td>
                                                    <td>
                                                        <button
                                                            onClick={() =>
                                                                openEditForm(tx)
                                                            }
                                                            className="action-button"
                                                        >
                                                            Editar
                                                        </button>
                                                        <button
                                                            onClick={() =>
                                                                handleDelete(tx)
                                                            }
                                                            className="action-button action-button-delete"
                                                        >
                                                            Eliminar
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </>
                    )}
                </section>
                {showForm && (
                    <div
                        className="modal-overlay"
                        onClick={() => setShowForm(false)}
                    >
                        <div
                            className="modal-content"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <TransactionForm
                                mode={formMode}
                                initialData={editingTx ?? undefined}
                                onSubmit={handleFormSubmit}
                                onCancel={() => setShowForm(false)}
                            />
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

const TransactionCard: React.FC<{
    tx: Transaction;
    onEdit: (tx: Transaction) => void;
    onDelete: (tx: Transaction) => void;
}> = ({ tx, onEdit, onDelete }) => (
    <div className="transaction-card">
        <div className="transaction-card-header">
            <div className="transaction-card-info">
                <h3 className="transaction-card-title">{tx.title}</h3>
                <span
                    className={`type-badge ${tx.type === "income"
                        ? "type-badge-income"
                        : "type-badge-expense"
                        }`}
                >
                    {tx.type === "income" ? "Ingreso" : "Gasto"}
                </span>
            </div>
            <div
                className={`transaction-card-amount ${tx.type === "income" ? "income" : "expense"
                    }`}
            >
                {tx.type === "expense" ? "-" : "+"}${tx.amount.toFixed(2)}
            </div>
        </div>

        <div className="transaction-card-details">
            <span>{tx.category}</span>
            <span>{new Date(tx.date).toLocaleDateString()}</span>
        </div>

        <div className="transaction-card-actions">
            <button onClick={() => onEdit(tx)} className="card-button card-button-edit">
                Editar
            </button>
            <button
                onClick={() => onDelete(tx)}
                className="card-button card-button-delete"
            >
                Eliminar
            </button>
        </div>
    </div>
);

interface SummaryCardProps {
    label: string;
    value: number;
    color: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ label, value, color }) => (
    <div className="summary-card">
        <p className="summary-card-label">{label}</p>
        <p className="summary-card-value" style={{ color }}>
            ${value.toFixed(2)}
        </p>
    </div>
);
