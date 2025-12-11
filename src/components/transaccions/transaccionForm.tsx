import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Transaction, TransactionType } from "../../types/transaccionType";

const schema = z.object({
    title: z.string().min(1, "Título requerido"),
    amount: z
        .number({ message: "Monto debe ser un número" })
        .positive("Monto debe ser mayor que cero"),
    type: z.enum(["income", "expense"], {
        message: "Selecciona un tipo",
    }),
    category: z.string().min(1, "Categoría requerida"),
    date: z.string().min(1, "Fecha requerida"),
});

export type TransactionFormValues = z.infer<typeof schema>;

interface TransactionFormProps {
    mode: "create" | "edit";
    initialData?: Transaction;
    onSubmit: (data: TransactionFormValues) => void;
    onCancel: () => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({
    mode,
    initialData,
    onSubmit,
    onCancel,
}) => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 640);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<TransactionFormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            title: "",
            amount: 0,
            type: "expense",
            category: "",
            date: new Date().toISOString().substring(0, 10),
        },
    });

    useEffect(() => {
        if (initialData && mode === "edit") {
            setValue("title", initialData.title);
            setValue("amount", initialData.amount);
            setValue("type", initialData.type as TransactionType);
            setValue("category", initialData.category);
            setValue("date", initialData.date.substring(0, 10));
        }
    }, [initialData, mode, setValue]);

    const submitHandler = (values: TransactionFormValues) => {
        onSubmit(values);
    };

    return (
        <div
            style={{
                borderRadius: isMobile ? 0 : 12,
                border: "1px solid #e5e7eb",
                padding: isMobile ? 20 : 24,
                background: "#ffffff",
                maxWidth: isMobile ? "100%" : 480,
                width: isMobile ? "100%" : "auto",
                maxHeight: isMobile ? "100vh" : "90vh",
                overflowY: "auto",
                boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                }}
            >
                <h3
                    style={{
                        margin: 0,
                        fontSize: isMobile ? 18 : 20,
                        fontWeight: 600,
                    }}
                >
                    {mode === "create" ? "Agregar transacción" : "Editar transacción"}
                </h3>
                <button
                    type="button"
                    onClick={onCancel}
                    style={{
                        background: "transparent",
                        border: "none",
                        fontSize: 24,
                        cursor: "pointer",
                        color: "#6b7280",
                        padding: 4,
                        lineHeight: 1,
                    }}
                    aria-label="Cerrar"
                >
                    ×
                </button>
            </div>

            <form onSubmit={handleSubmit(submitHandler)}>
                <div style={{ marginBottom: 16 }}>
                    <label>
                        <span
                            style={{
                                display: "block",
                                marginBottom: 6,
                                fontSize: 14,
                                fontWeight: 500,
                                color: "#374151",
                            }}
                        >
                            Título
                        </span>
                        <input
                            style={{
                                width: "100%",
                                padding: isMobile ? 12 : 10,
                                fontSize: 14,
                                border: "2px solid #e5e7eb",
                                borderRadius: 8,
                            }}
                            {...register("title")}
                        />
                    </label>
                    {errors.title && (
                        <div
                            style={{
                                color: "#dc2626",
                                fontSize: 12,
                                marginTop: 4,
                            }}
                        >
                            {errors.title.message}
                        </div>
                    )}
                </div>

                <div style={{ marginBottom: 16 }}>
                    <label>
                        <span
                            style={{
                                display: "block",
                                marginBottom: 6,
                                fontSize: 14,
                                fontWeight: 500,
                                color: "#374151",
                            }}
                        >
                            Monto
                        </span>
                        <input
                            type="number"
                            step="0.01"
                            style={{
                                width: "100%",
                                padding: isMobile ? 12 : 10,
                                fontSize: 14,
                                border: "2px solid #e5e7eb",
                                borderRadius: 8,
                            }}
                            {...register("amount", { valueAsNumber: true })}
                        />
                    </label>
                    {errors.amount && (
                        <div
                            style={{
                                color: "#dc2626",
                                fontSize: 12,
                                marginTop: 4,
                            }}
                        >
                            {errors.amount.message}
                        </div>
                    )}
                </div>

                <div style={{ marginBottom: 16 }}>
                    <label>
                        <span
                            style={{
                                display: "block",
                                marginBottom: 6,
                                fontSize: 14,
                                fontWeight: 500,
                                color: "#374151",
                            }}
                        >
                            Tipo
                        </span>
                        <select
                            style={{
                                width: "100%",
                                padding: isMobile ? 12 : 10,
                                fontSize: 14,
                                border: "2px solid #e5e7eb",
                                borderRadius: 8,
                            }}
                            {...register("type")}
                        >
                            <option value="">Selecciona...</option>
                            <option value="income">Ingreso</option>
                            <option value="expense">Gasto</option>
                        </select>
                    </label>
                    {errors.type && (
                        <div
                            style={{
                                color: "#dc2626",
                                fontSize: 12,
                                marginTop: 4,
                            }}
                        >
                            {errors.type.message}
                        </div>
                    )}
                </div>

                <div style={{ marginBottom: 16 }}>
                    <label>
                        <span
                            style={{
                                display: "block",
                                marginBottom: 6,
                                fontSize: 14,
                                fontWeight: 500,
                                color: "#374151",
                            }}
                        >
                            Categoría
                        </span>
                        <input
                            style={{
                                width: "100%",
                                padding: isMobile ? 12 : 10,
                                fontSize: 14,
                                border: "2px solid #e5e7eb",
                                borderRadius: 8,
                            }}
                            {...register("category")}
                        />
                    </label>
                    {errors.category && (
                        <div
                            style={{
                                color: "#dc2626",
                                fontSize: 12,
                                marginTop: 4,
                            }}
                        >
                            {errors.category.message}
                        </div>
                    )}
                </div>

                <div style={{ marginBottom: 20 }}>
                    <label>
                        <span
                            style={{
                                display: "block",
                                marginBottom: 6,
                                fontSize: 14,
                                fontWeight: 500,
                                color: "#374151",
                            }}
                        >
                            Fecha
                        </span>
                        <input
                            type="date"
                            style={{
                                width: "100%",
                                padding: isMobile ? 12 : 10,
                                fontSize: 14,
                                border: "2px solid #e5e7eb",
                                borderRadius: 8,
                            }}
                            {...register("date")}
                        />
                    </label>
                    {errors.date && (
                        <div
                            style={{
                                color: "#dc2626",
                                fontSize: 12,
                                marginTop: 4,
                            }}
                        >
                            {errors.date.message}
                        </div>
                    )}
                </div>

                <div
                    style={{
                        marginTop: 24,
                        display: "flex",
                        flexDirection: isMobile ? "column-reverse" : "row",
                        justifyContent: "flex-end",
                        gap: isMobile ? 8 : 12,
                    }}
                >
                    <button
                        type="button"
                        onClick={onCancel}
                        style={{
                            padding: "10px 20px",
                            background: "#fff",
                            color: "#374151",
                            border: "2px solid #e5e7eb",
                            borderRadius: 8,
                            cursor: "pointer",
                            fontSize: 14,
                            fontWeight: 500,
                            width: isMobile ? "100%" : "auto",
                        }}
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        style={{
                            padding: "10px 20px",
                            background: "#2563eb",
                            color: "#fff",
                            border: "none",
                            borderRadius: 8,
                            cursor: "pointer",
                            fontSize: 14,
                            fontWeight: 600,
                            width: isMobile ? "100%" : "auto",
                        }}
                    >
                        {mode === "create" ? "Agregar" : "Guardar"}
                    </button>
                </div>
            </form>
        </div>
    );
};
