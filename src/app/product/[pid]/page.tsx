import getProductById from "@/libs/products/getProductById";
import Image from "next/image";

export default async function ProductDetailPage({ params }: { params: { pid: string } }) {

    const product = await getProductById(params.pid)

    return (
        <main className="bg-slate-50 dark:bg-gray-900 mt-18 h-[120vh] text-center">
            <h1 className="text-lg font-medium">{product.data.name}</h1>
            <div className="flex flex-row my-5">
                <Image src={product.data.picture} alt="Car Image" width={0} height={0} sizes="100vw" className="rounded-lg w-[30%]" />
                <div className="text-md mx-5 text-left"> {product.data.description}
                    <div className="text-md mx-5">SKU: {product.data.sku}</div>
                    <div className="text-md mx-5">Category: {product.data.category}</div>
                    <div className="text-md mx-5">Price: {product.data.price}</div>
                    <div className="text-md mx-5">Stock Quantity: {product.data.stockQuantity} {product.unit}</div>
                </div>
            </div>
        </main>
    );
}