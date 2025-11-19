'use client';

import Image from "next/image";
import EditRequestButton from "./EditRequestButton";
import DeleteRequestButton from "./DeleteRequestButton";

interface RequestCardProps {
    request: {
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
    };
    product?: {
        _id: string;
        name: string;
        sku: string;
        picture: string;
        stockQuantity: number;
    };
    token: string;
}

export default function RequestCard({ request, product, token }: RequestCardProps) {
    const isStockOut = request.transactionType === "stockOut";

    // Use product data from props, fallback to request's product_id
    const productName = product?.name || "Product";
    const productPicture = product?.picture || request.product_id.picture;
    const stockQuantity = product?.stockQuantity ?? request.product_id.stockQuantity;

    return (
        <div className={`rounded-3xl p-6 shadow-lg relative ${isStockOut
            ? 'bg-gradient-to-br from-orange-300 to-pink-400 dark:from-purple-300 dark:to-pink-400'
            : 'bg-gradient-to-br from-green-300 to-green-400 dark:from-green-300 dark:to-blue-500'
            }`}>
            {/* Stock Type Badge */}
            <div className="absolute top-6 right-6">
                <span className="bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-800">
                    {isStockOut ? 'stock out' : 'stock in'}
                </span>
            </div>

            <div className="flex items-center gap-8">
                {/* Product Image */}
                <div className="flex-shrink-0">
                    <Image
                        src={productPicture}
                        alt={productName}
                        width={150}
                        height={150}
                        className="object-cover rounded-xl"
                    />
                </div>

                {/* Request Section */}
                <div className="flex-col w-[420px]">
                    <h3 className="text-3xl font-bold text-gray-900 mb-1">Request</h3>
                    <p className="text-sm text-gray-700">request id: {request._id}</p>
                    <p className="text-sm text-gray-700 mb-4">date: {request.transactionDate}</p>

                    <div className="flex gap-3">
                        <div className="bg-white rounded-xl px-4 py-3 shadow">
                            <p className="text-xs text-gray-600 font-medium">Request amount</p>
                            <p className="text-gray-900 font-semibold">{request.itemAmount} pieces</p>
                        </div>

                        <div className="bg-white rounded-xl px-4 py-3 shadow">
                            <p className="text-xs text-gray-600 font-medium">User</p>
                            <p className="text-gray-900 font-semibold">{request.user.name}</p>
                        </div>
                    </div>
                </div>

                {/* SKU Section */}
                <div className="flex-grow">
                    <h3 className="text-3xl font-bold text-gray-900 mb-1">{product?.name}</h3>
                    <p className="text-sm text-gray-700">sku: {request.product_id.sku}</p>
                    <p className="text-sm text-gray-700 mb-4">product id: {request.product_id._id}</p>

                    <div className="bg-white rounded-xl px-4 py-3 shadow inline-block">
                        <p className="text-xs text-gray-600 font-medium">Stock</p>
                        <p className="text-gray-900 font-semibold">{stockQuantity} pieces</p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3 pt-10 ml-auto">
                    <EditRequestButton
                        requestId={request._id}
                        initialData={{
                            transactionDate: request.transactionDate,
                            transactionType: request.transactionType,
                            itemAmount: request.itemAmount,
                            productId: request.product_id._id,
                        }}
                        token={token}
                        productAmount={stockQuantity}
                    />
                    <DeleteRequestButton
                        requestId={request._id}
                        token={token}
                    />
                </div>
            </div>
        </div>
    );
}