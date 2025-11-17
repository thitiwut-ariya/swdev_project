import Link from "next/link";
import { Product, ProductJson } from "../../interfaces";
import ProductItem from "./ProductItem";

export default async function ProductGrid({ productJson }: { productJson: ProductJson }) {

    const products = await productJson;

    return (
        <div className="grid grid-cols-4 gap-y-24 mt-12 justify-items-center">
            {products.data.map((product: Product) => (
                <Link href={`/product/${product.id}`} key={product.id}>
                    <ProductItem name={product.name} description={product.description} picture={product.picture} />
                </Link>
            ))}
        </div>
    );
}