"use client";

import addProduct from "@/libs/products/addProduct";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function AddProductButton({ token }: { token: string }) {
    const [showModal, setShowModal] = useState(false);
    const router = useRouter()

    const [form, setForm] = useState({
        name: "",
        sku: "",
        description: "",
        category: "",
        price: 0,
        stockQuantity: 0,
        unit: "",
        picture: "",
        isActive: true,
    });

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const target = e.target;
        const name = target.name;

        let value: string | number | boolean = target.value;

        if (target instanceof HTMLInputElement && target.type === "checkbox") {
            value = target.checked;
        } else if (target instanceof HTMLInputElement && target.type === "number") {
            const parsed = target.value === "" ? "" : Number(target.value);
            value = parsed;
        }

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = () => {
        const res = addProduct(form, token)

        console.log("Product Submitted:", form);

        setShowModal(false);

        if (!res) return;
        router.refresh();
        toast.success("Product added succesfully");
    };

    return (
        <>
            {/* ADD BUTTON */}
            <button onClick={() => setShowModal(true)} className="rounded-2xl bg-lime-500 px-5 py-3 ml-auto mr-8 text-white text-xl 
            delay-50 duration-300 ease-in-out hover:bg-green-500 hover:-translate-y-1 hover:scale-105">
                Add
            </button>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">

                    <div className="bg-white dark:bg-gray-900 w-[90%] max-w-lg p-6 rounded-2xl shadow-xl border border-gray-300 
                    dark:border-gray-700">
                        <h2 className="text-2xl font-bold text-amber-600 dark:text-cyan-400 mb-4">
                            Add New Product
                        </h2>

                        <div className="grid grid-cols-1 gap-4 max-h-[70vh] overflow-y-auto pr-2 pt-1">
                            <input name="name" placeholder="Product Name" className={inputStyle} onChange={handleChange} />
                            <input name="sku" placeholder="SKU" className={inputStyle} onChange={handleChange} />
                            <textarea name="description" placeholder="Description" className={inputStyle} onChange={handleChange} />
                            <input name="category" placeholder="Category" className={inputStyle} onChange={handleChange} />
                            <input name="price" type="number" placeholder="Price" className={inputStyle} onChange={handleChange} />
                            <input name="stockQuantity" type="number" placeholder="Stock Quantity" className={inputStyle}
                                onChange={handleChange} />
                            <input name="unit" placeholder="Unit (piece, pack, box, etc.)" className={inputStyle} onChange={handleChange} />
                            <input name="picture" placeholder="Image URL" className={inputStyle} onChange={handleChange} />
                            <label className="flex items-center gap-2"> <input type="checkbox" name="isActive" checked={form.isActive}
                                onChange={handleChange} />
                                <span className="text-gray-800 dark:text-gray-300">Active Product</span>
                            </label>
                        </div>

                        {/* BUTTONS */}
                        <div className="flex justify-end gap-4 mt-6">
                            <button onClick={() => setShowModal(false)} className="px-5 py-2 rounded-xl bg-gray-500 
                            text-white dark:text-white hover:bg-red-500">
                                Cancel
                            </button>

                            <button onClick={handleSubmit} className="px-5 py-2 rounded-xl bg-amber-500 dark:bg-cyan-500 
                            hover:bg-amber-600 dark:hover:bg-cyan-400 text-white font-semibold">
                                Save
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
input-style border border-gray-300 dark:border-gray-600 
rounded-xl ml-1 p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200
focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-cyan-500
`;
