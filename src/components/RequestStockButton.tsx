"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import createRequest from "@/libs/requests/createRequest";
import { FormControl, MenuItem, Select } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function RequestStockButton({ token, id, stock }: { token: string, id: string, stock: number }) {
    const [showModal, setShowModal] = useState(false);
    const router = useRouter()

    const [quantity, setQuantity] = useState(0);
    const [stockType, setStockType] = useState("");

    const handleSubmit = () => {
        const res = createRequest(new Date().toISOString(), stockType, quantity, id, token)

        setShowModal(false);

        if (!res) return;
        router.refresh();
        toast.success("Stock requested succesfully");
    };

    useEffect(() => {
        if (stockType === "stockOut") setQuantity(Math.min(quantity, Math.min(stock, 50)))
    }, [stockType])

    return (
        <>
            {/* ADD BUTTON */}
            <button onClick={() => setShowModal(true)} className="rounded-2xl bg-slate-100 px-5 py-3 mr-8 ml-auto text-slate-500 text-xl 
            delay-50 duration-300 ease-in-out hover:bg-slate-500 hover:text-white dark:bg-slate-500 dark:text-slate-100 
            hover:-translate-y-1 hover:scale-105 dark:hover:bg-slate-400">
                Stock Request
            </button>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">

                    <div className="bg-white dark:bg-gray-900 w-[90%] max-w-lg p-6 rounded-2xl shadow-xl border border-gray-300 
                    dark:border-gray-700">
                        <FormControl fullWidth variant="outlined">
                            <Select
                                value={stockType}
                                onChange={(e) => setStockType(e.target.value)}
                                displayEmpty
                                className="border border-gray-400 dark:border-gray-300 rounded-lg mb-4"
                                IconComponent={() => (
                                    <KeyboardArrowDownIcon className="text-amber-500 dark:text-cyan-500" />
                                )}
                            >
                                <MenuItem value="" disabled>
                                    <div className="text-gray-400 dark:text-gray-500">Select Type</div>
                                </MenuItem>
                                <MenuItem value="stockIn">
                                    <div className="dark:text-white">Stock In</div>
                                </MenuItem>
                                <MenuItem value="stockOut">
                                    <div className="dark:text-white">Stock Out</div>
                                </MenuItem>
                            </Select>
                        </FormControl>
                        <input name="quantity" type="number" min={0} placeholder="Quantity" className={inputStyle} value={quantity}
                            max={stockType === "stockOut" ? Math.min(stock, 50) : undefined} onChange={(e) => {
                                if (stockType === "stockOut") setQuantity(Math.min(Number(e.target.value), Math.min(stock, 50)))
                                else setQuantity(Number(e.target.value))
                            }} />
                        {/* BUTTONS */}
                        <div className="flex justify-end gap-4 mt-6">
                            <button onClick={() => setShowModal(false)} className="px-5 py-2 rounded-xl bg-gray-500 
                            text-white dark:text-white hover:bg-red-500">
                                Cancel
                            </button>

                            <button onClick={handleSubmit} className="px-5 py-2 rounded-xl bg-amber-500 dark:bg-cyan-500 
                            hover:bg-amber-600 dark:hover:bg-cyan-400 text-white font-semibold">
                                Request
                            </button>
                        </div>
                    </div>
                </div>
            )
            }
        </>
    );
}

/* Tailwind helper class */
const inputStyle = `
input-style border border-gray-300 dark:border-gray-600 
rounded-xl p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200
focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-cyan-500
`;
