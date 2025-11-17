"use client";

import deleteProduct from "@/libs/products/deleteProduct";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function DeleteProductButton({ token, id }: { token: string; id: string }) {
    const [showModal, setShowModal] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            await deleteProduct(id, token);
            setShowModal(false);
            router.refresh();
            toast.success("Product deleted successfully");
        } catch (error) {
            console.error("Error deleting product:", error);
            toast.error("Failed to delete product");
            setIsDeleting(false);
        }
    };

    return (
        <>
            {/* DELETE BUTTON */}
            <button 
                className="rounded-xl bg-red-600 dark:bg-blue-600 px-5 py-3 ml-auto text-white text-xl 
                delay-50 duration-300 ease-in-out hover:bg-red-700 dark:hover:bg-blue-700 hover:-translate-y-1 hover:scale-105"
                onClick={() => setShowModal(true)}
            >
                Delete
            </button>

            {/* CONFIRMATION MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
                    <div className="bg-white dark:bg-gray-900 w-[90%] max-w-md p-6 rounded-2xl shadow-xl border border-gray-300 
                    dark:border-gray-700">
                        {/* Warning Icon */}
                        <div className="flex justify-center mb-4">
                            <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                <svg 
                                    className="w-8 h-8 text-red-600 dark:text-red-500" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    <path 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round" 
                                        strokeWidth={2} 
                                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
                                    />
                                </svg>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">
                            Delete Product?
                        </h2>
                        
                        <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
                            Are you sure you want to delete this product? This action cannot be undone.
                        </p>

                        {/* BUTTONS */}
                        <div className="flex justify-center gap-4">
                            <button 
                                onClick={() => setShowModal(false)} 
                                disabled={isDeleting}
                                className="px-6 py-2 rounded-xl bg-gray-500 text-white hover:bg-gray-600 
                                disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Cancel
                            </button>

                            <button 
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="px-6 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold
                                disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {isDeleting ? "Deleting..." : "Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}