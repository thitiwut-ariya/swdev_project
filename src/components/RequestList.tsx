'use client';

import { useEffect, useState } from "react";
import getRequests from "@/libs/requests/getRequests";
import getProductById from "@/libs/products/getProductById";
import RequestCard from "./RequestCard";
import { toast } from "sonner";

interface Request {
    _id: string;
    transactionDate: string;
    transactionType: string;
    itemAmount: number;
    product_id: {
        _id: string;
        sku: string;
        picture: string;
        stockQuantity: number;
    };
    user: {
        name: string;
    };
}

interface Product {
    _id: string;
    name: string;
    sku: string;
    picture: string;
    stockQuantity: number;
}

export default function RequestsList({ token }: { token: string }) {
    const [requests, setRequests] = useState<Request[]>([]);
    const [products, setProducts] = useState<Record<string, Product>>({});
    const [loading, setLoading] = useState(true);

    const fetchData = async (opts?: { skipLoading?: boolean }) => {
        const skipLoading = opts?.skipLoading ?? false;

        if (!skipLoading) setLoading(true);

        try {
            // Fetch all requests
            const requestsData = await getRequests(token);
            const fetchedRequests = requestsData.data || [];
            setRequests(fetchedRequests);

            // Get unique product IDs
            const productIds = [
                ...new Set(
                    fetchedRequests.map((req: Request) => req.product_id._id)
                ),
            ];

            // Fetch all products in parallel
            const productPromises = productIds
                .filter((id): id is string => !!id)
                .map((id) => getProductById(id));
            const productResults = await Promise.all(productPromises);

            // Create a map of product ID to product data
            const productsMap: Record<string, Product> = {};
            productResults.forEach((result) => {
                if (result.data) {
                    productsMap[result.data._id] = result.data;
                }
            });

            setProducts(productsMap);
        } catch (error) {
            console.error("Error fetching data:", error);
            toast.error("Failed to load requests");
        } finally {
            if (!skipLoading) setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [token]); // token เปลี่ยนค่อยดึงใหม่

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="text-gray-600 dark:text-gray-400 text-lg">
                    Loading requests...
                </div>
            </div>
        );
    }

    if (requests.length === 0) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="text-gray-600 dark:text-gray-400 text-lg">
                    No requests found
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {requests.map((request) => (
<RequestCard
  key={request._id}
  request={request}
  product={products[request.product_id._id]}
  token={token}
  onChange={() => {
      // ครอบใน {} ให้เป็นฟังก์ชันที่ return void
      fetchData({ skipLoading: true });
  }}
/>
            ))}
        </div>
    );
}
