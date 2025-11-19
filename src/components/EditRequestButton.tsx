'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import updateRequest from "@/libs/requests/updateRequest";

interface EditRequestButtonProps {
    requestId: string;
    initialData: {
        transactionDate: string;
        transactionType: string;
        itemAmount: number;
        productId: string;
    };
    token: string;
    productAmount: number;
    onSuccess?: () => void;
}

export default function EditRequestButton({ requestId, initialData, token, productAmount, onSuccess }: EditRequestButtonProps) {
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const [form, setForm] = useState({
        transactionDate: initialData.transactionDate,
        transactionType: initialData.transactionType,
        itemAmount: initialData.itemAmount,
        productId: initialData.productId,
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const target = e.target;
        const name = target.name;
        let value: string | number = target.value;

        if (name === "itemAmount") {
            value = Number(target.value);
        }

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handleSubmit = async () => {
        if (form.itemAmount <= 0) {
            toast.error("Item amount must be greater than 0");
            return;
        } else if (form.transactionType === "stockOut" && ((form.itemAmount > productAmount) || (form.itemAmount > 50))) {
            toast.error("Stock Out amount exceeds available stock or limit of 50 items");
            return;
        }

        try {
            setLoading(true);
            await updateRequest(requestId, form, token);
            setShowModal(false);
            router.refresh();
            toast.success("Request updated successfully");
                        onSuccess?.();
        } catch (error) {
            console.error("Error updating request:", error);
            toast.error("Failed to update request");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* EDIT BUTTON */}
            <button
                onClick={() => setShowModal(true)}
                className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-8 py-3 rounded-xl shadow-md transition-all hover:scale-105"
            >
                Edit
            </button>

            {/* EDIT MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
                    <div className="bg-white dark:bg-gray-900 w-[90%] max-w-lg p-6 rounded-2xl shadow-xl border border-gray-300 dark:border-gray-700">
                        <h2 className="text-2xl font-bold text-amber-600 dark:text-cyan-400 mb-4">
                            Edit Request
                        </h2>

                        <div className="grid grid-cols-1 gap-4 pt-1">
                            {/* Transaction Type Dropdown */}
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                                    Transaction Type
                                </label>
                                <select
                                    name="transactionType"
                                    value={form.transactionType}
                                    className={inputStyle}
                                    onChange={handleChange}
                                >
                                    <option value="stockIn">Stock In</option>
                                    <option value="stockOut">Stock Out</option>
                                </select>
                            </div>

                            {/* Item Amount */}
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                                    Item Amount
                                </label>
                                <input
                                    name="itemAmount"
                                    type="number"
                                    value={form.itemAmount}
                                    className={inputStyle}
                                    onChange={handleChange}
                                    min="0"
                                />
                            </div>

                            {/* Transaction Date */}
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                                    Transaction Date
                                </label>
                                <input
                                    name="transactionDate"
                                    type="date"
                                    value={form.transactionDate}
                                    className={inputStyle}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* BUTTONS */}
                        <div className="flex justify-end gap-4 mt-6">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-5 py-2 rounded-xl bg-gray-500 text-white hover:bg-red-500"
                                disabled={loading}
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="px-5 py-2 rounded-xl bg-amber-500 dark:bg-cyan-500 hover:bg-amber-600 dark:hover:bg-cyan-400 text-white font-semibold disabled:opacity-50"
                                disabled={loading}
                            >
                                {loading ? "Saving..." : "Save"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

const inputStyle = `
border border-gray-300 dark:border-gray-600 
rounded-xl p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200
focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-cyan-500
w-full
`;