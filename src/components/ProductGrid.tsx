import Link from "next/link";
import ProductItem from "./ProductItem";
import { Product } from "../../interfaces";

export default function ProductGrid({ products }: { products: Product[] }) {

    return (
        <div className="grid grid-cols-4 gap-y-24 mt-12 justify-items-center">
            {products.map((product: Product) => (
                <Link href={`/product/${product.id}`} key={product.id}>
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
