"use client";

import updateProduct from "@/libs/products/updateProduct";
import getProductById from "@/libs/products/getProductById";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Product } from "../../interfaces";

export default function EditProductButton({ token, id }: { token: string, id: string }) {
    const [showModal, setShowModal] = useState(false);
    const [productData, setProductData] = useState<Product | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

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

    // Fetch product data when modal opens
    useEffect(() => {
        if (showModal && !productData) {
            setLoading(true);
            getProductById(id)
                .then((data) => {
                    const product = data.data; // Assuming API returns { success, count, data }
                    setProductData(product);
                    // Set form with fetched data
                    setForm({
                        name: product.name,
                        sku: product.sku,
                        description: product.description,
                        category: product.category,
                        price: product.price,
                        stockQuantity: product.stockQuantity,
                        unit: product.unit,
                        picture: product.picture,
                        isActive: product.isActive,
                    });
                    setLoading(false);
                })
                .catch((error) => {
                    console.error("Error fetching product:", error);
                    toast.error("Failed to load product data");
                    setLoading(false);
                });
        }
    }, [showModal, id, productData]);

    const handleChange = (e: any) => {
        const { name, value, type, checked } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async () => {
        try {
            await updateProduct(id, form, token);
            console.log("Product Submitted:", form);
            setShowModal(false);
            router.refresh();
            toast.success("Product edited successfully");
        } catch (error) {
            console.error("Error updating product:", error);
            toast.error("Failed to update product");
        }
    };

    return (
        <>
            {/* EDIT BUTTON */}
            <button 
                onClick={() => setShowModal(true)} 
                className="rounded-2xl bg-amber-500 dark:bg-cyan-500 px-5 py-3 ml-auto mr-8 text-white text-xl 
                delay-50 duration-300 ease-in-out hover:bg-orange-500 dark:hover:bg-blue-500 hover:-translate-y-1 hover:scale-105"
            >
                Edit
            </button>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
                    <div className="bg-white dark:bg-gray-900 w-[90%] max-w-lg p-6 rounded-2xl shadow-xl border border-gray-300 
                    dark:border-gray-700">
                        <h2 className="text-2xl font-bold text-amber-600 dark:text-cyan-400 mb-4">
                            Edit Product
                        </h2>

                        {loading ? (
                            <div className="text-center py-8 text-gray-600 dark:text-gray-400">
                                Loading product data...
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 gap-4 max-h-[70vh] overflow-y-auto pr-2 pt-1">
                                    <input 
                                        name="name" 
                                        value={form.name}
                                        placeholder="Product Name" 
                                        className={inputStyle} 
                                        onChange={handleChange} 
                                    />
                                    <input 
                                        name="sku" 
                                        value={form.sku}
                                        placeholder="SKU" 
                                        className={inputStyle} 
                                        onChange={handleChange} 
                                    />
                                    <textarea 
                                        name="description" 
                                        value={form.description}
                                        placeholder="Description" 
                                        className={inputStyle} 
                                        onChange={handleChange} 
                                    />
                                    <input 
                                        name="category" 
                                        value={form.category}
                                        placeholder="Category" 
                                        className={inputStyle} 
                                        onChange={handleChange} 
                                    />
                                    <input 
                                        name="price" 
                                        type="number" 
                                        value={form.price}
                                        placeholder="Price" 
                                        className={inputStyle} 
                                        onChange={handleChange} 
                                    />
                                    <input 
                                        name="stockQuantity" 
                                        type="number" 
                                        value={form.stockQuantity}
                                        placeholder="Stock Quantity" 
                                        className={inputStyle}
                                        onChange={handleChange} 
                                    />
                                    <input 
                                        name="unit" 
                                        value={form.unit}
                                        placeholder="Unit (piece, pack, box, etc.)" 
                                        className={inputStyle} 
                                        onChange={handleChange} 
                                    />
                                    <input 
                                        name="picture" 
                                        value={form.picture}
                                        placeholder="Image URL" 
                                        className={inputStyle} 
                                        onChange={handleChange} 
                                    />
                                    <label className="flex items-center gap-2">
                                        <input 
                                            type="checkbox" 
                                            name="isActive" 
                                            checked={form.isActive}
                                            onChange={handleChange} 
                                        />
                                        <span className="text-gray-800 dark:text-gray-300">Active Product</span>
                                    </label>
                                </div>

                                {/* BUTTONS */}
                                <div className="flex justify-end gap-4 mt-6">
                                    <button 
                                        onClick={() => setShowModal(false)} 
                                        className="px-5 py-2 rounded-xl bg-gray-500 
                                        text-white dark:text-white hover:bg-red-500"
                                    >
                                        Cancel
                                    </button>

                                    <button 
                                        onClick={handleSubmit} 
                                        className="px-5 py-2 rounded-xl bg-amber-500 dark:bg-cyan-500 
                                        hover:bg-amber-600 dark:hover:bg-cyan-400 text-white font-semibold"
                                    >
                                        Save
                                    </button>
                                </div>
                            </>
                        )}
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