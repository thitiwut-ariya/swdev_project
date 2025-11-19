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
    onChange?: () => void;
}

export default function RequestCard({ request, product, token,onChange }: RequestCardProps) {
    const isStockOut = request.transactionType === "stockOut";

    // Use product data from props, fallback to request's product_id
    const productName = product?.name || "Product";
    const productPicture = product?.picture || request.product_id.picture;
    const stockQuantity = product?.stockQuantity ?? request.product_id.stockQuantity;

    // format date -> YYYY-MM-DD (no time)
    const formattedDate = new Date(request.transactionDate).toISOString().split("T")[0];

    return (
        <div
            className={`rounded-3xl p-6 shadow-lg relative ${
                isStockOut
                    ? "bg-gradient-to-br from-orange-300 to-pink-400 dark:from-purple-300 dark:to-pink-400"
                    : "bg-gradient-to-br from-green-300 to-green-400 dark:from-green-300 dark:to-blue-500"
            }`}
        >
            {/* Stock Type Badge */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                <span className="bg-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold text-gray-800">
                    {isStockOut ? "stock out" : "stock in"}
                </span>
            </div>

            {/* เปลี่ยนให้ align บนเหมือนกัน */}
            <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
                {/* Product Image */}
                <div className="flex-shrink-0 self-center lg:self-start">
                    <Image
                        src={productPicture}
                        alt={productName}
                        width={150}
                        height={150}
                        className="object-cover rounded-xl w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40"
                    />
                </div>

                {/* Request Section */}
                <div className="flex flex-col w-full lg:w-[420px]">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                        Request
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 truncate max-w-xs sm:max-w-md">
                        request id: {request._id}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-700 mb-4">
                        date: {formattedDate}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="bg-white rounded-xl px-4 py-3 shadow">
                            <p className="text-xs text-gray-600 font-medium">Request amount</p>
                            <p className="text-gray-900 font-semibold">
                                {request.itemAmount} pieces
                            </p>
                        </div>

                        <div className="bg-white rounded-xl px-4 py-3 shadow">
                            <p className="text-xs text-gray-600 font-medium">User</p>
                            <p className="text-gray-900 font-semibold break-words">
                                {request.user.name}
                            </p>
                        </div>
                    </div>
                </div>

                {/* SKU Section */}
                <div className="flex-grow w-full">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 break-words">
                        {product?.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 break-all">
                        sku: {request.product_id.sku}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-700 mb-4 break-all">
                        product id: {request.product_id._id}
                    </p>

                    <div className="bg-white rounded-xl px-4 py-3 shadow inline-block">
                        <p className="text-xs text-gray-600 font-medium">Stock</p>
                        <p className="text-gray-900 font-semibold">
                            {stockQuantity} pieces
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-row lg:flex-col gap-3 pt-4 lg:pt-10 lg:ml-auto w-full lg:w-auto justify-end">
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
                    onSuccess={onChange}   // ✅ เรียก onChange หลัง edit
                />
                <DeleteRequestButton
                    requestId={request._id}
                    token={token}
                    onSuccess={onChange}   // ✅ เรียก onChange หลัง delete
                />
                </div>
            </div>
        </div>
    );
}
