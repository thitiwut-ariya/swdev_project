import Link from "next/link";
import ProductItem from "./ProductItem";
import { Product } from "../../interfaces";

export default function ProductGrid({ products }: { products: Product[] }) {

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 xl:gap-y-24 mt-8 sm:mt-10 lg:mt-12 justify-items-center px-2 sm:px-4 lg:px-6">
            {products.map((product: Product) => (
                <Link href={`/product/${product.id}`} key={product.id} className="w-full max-w-[325px]">
                    <ProductItem
                        name={product.name}
                        description={product.description}
                        picture={product.picture}
                    />
                </Link>
            ))}
        </div>
    );
}