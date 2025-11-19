'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import createRequest from "@/libs/requests/createRequest";

export default function AddRequestButton({token, productId,productAmount}: {token: string, productId: string, productAmount: number}) {
  
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const [form, setForm] = useState({
        transactionType: "stockIn",
        itemAmount: 0,
        transactionDate: new Date().toISOString().split('T')[0], // Default to today
    });

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: name === "itemAmount" ? Number(value) : value,
        }));
    };

    const handleSubmit = async () => {
        if (form.itemAmount <= 0) {
            toast.error("Item amount must be greater than 0");
            return;
        }else if (form.transactionType === "stockOut" && ((form.itemAmount > productAmount)|| (form.itemAmount > 50))) {
            toast.error("Stock Out amount exceeds available stock or limit of 50 items");
            return;
        }

        try {
            setLoading(true);
            await createRequest(
                form.transactionType,
                form.itemAmount,
                productId,
                token,
                form.transactionDate
            );
            console.log("Request Submitted:", form);
            setShowModal(false);
            router.refresh();
            toast.success("Request created successfully");
            
            // Reset form
            setForm({
                transactionType: "stockIn",
                itemAmount: 0,
                transactionDate: new Date().toISOString().split('T')[0],
            });
        } catch (error) {
            console.error("Error creating request:", error);
            toast.error("Failed to create request");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* ADD REQUEST BUTTON */}
            <button
                className="rounded-2xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white px-6 py-3 font-medium hover:bg-gray-100 dark:hover:bg-gray-600 hover:scale-105 transition-transform"
                onClick={() => setShowModal(true)}
            >
                Add Request
            </button>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
                    <div className="bg-white dark:bg-gray-900 w-[90%] max-w-lg p-6 rounded-2xl shadow-xl border border-gray-300 dark:border-gray-700">
                        <h2 className="text-2xl font-bold text-amber-600 dark:text-cyan-400 mb-4">
                            Create Request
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
                                    placeholder="0" 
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
                                onClick={() => {
                                    setShowModal(false);
                                    // Reset form on cancel
                                    setForm({
                                        transactionType: "stockIn",
                                        itemAmount: 0,
                                        transactionDate: new Date().toISOString().split('T')[0],
                                    });
                                }} 
                                className="px-5 py-2 rounded-xl bg-gray-500 text-white hover:bg-red-500"
                                disabled={loading}
                            >
                                Cancel
                            </button>

                            <button 
                                onClick={handleSubmit} 
                                className="px-5 py-2 rounded-xl bg-amber-500 dark:bg-cyan-500 hover:bg-amber-600 dark:hover:bg-cyan-400 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={loading}
                            >
                                {loading ? "Creating..." : "Create"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

/* Tailwind helper class */
const inputStyle = `
border border-gray-300 dark:border-gray-600 
rounded-xl p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200
focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-cyan-500
w-full
`;