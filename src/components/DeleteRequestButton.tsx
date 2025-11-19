'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import deleteRequest from "@/libs/requests/deleteRequest";

interface DeleteRequestButtonProps {
    requestId: string;
    token: string;
    onSuccess?: () => void; 
}

export default function DeleteRequestButton({ requestId, token, onSuccess }: DeleteRequestButtonProps) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this request?")) return;

        try {
            setLoading(true);
            await deleteRequest(requestId, token);
            router.refresh();
            toast.success("Request deleted successfully");
            onSuccess?.();   // ✅ แจ้ง parent ให้ refetch
        } catch (error) {
            console.error("Error deleting request:", error);
            toast.error("Failed to delete request");
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white font-bold px-8 py-3 rounded-xl shadow-md transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
        >
            {loading ? "Deleting..." : "Delete"}
        </button>
    );
}