"use client";

import AddProductButton from "@/components/AddProductButton";
import ProductGrid from "@/components/ProductGrid";
import getProducts from "@/libs/products/getProducts";
import { Session } from "next-auth";
import { useState, useEffect } from "react";
import { Product, ProductJson } from "../../interfaces";

export default function ProductClient({ initialProducts, session, isAdmin }: { initialProducts: ProductJson, session: Session | null, isAdmin: boolean }) {
    const [products, setProducts] = useState<Product[]>(initialProducts.data);
    const [search, setSearch] = useState("");
    const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts.data);

    // Filter products whenever search changes
    useEffect(() => {
        console.log(products)
        const lower = search.toLowerCase();
        setFilteredProducts(
            products.filter(
                (p) =>
                    p.name.toLowerCase().includes(lower) ||
                    p.description.toLowerCase().includes(lower)
            )
        );
    }, [search, products]);

    return (
        <main className="bg-slate-50 dark:bg-gray-900 mt-18 h-[120vh]">
            <div className="flex flex-row items-center justify-center pt-12">
                <div className="px-5 py-3 mr-auto ml-8"></div>
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products..."
                    className="w-[400px] border border-3 border-amber-300 rounded-xl p-3 mx-5 hover:border-amber-500 
                    delay-50 duration-300 ease-in-out focus:bg-amber-50 focus:outline-none dark:text-white dark:border-blue-300 
                    dark:hover:border-blue-500 dark:focus:bg-sky-800"
                />
                <button
                    onClick={() => setFilteredProducts(
                        products.filter(
                            (p) =>
                                p.name.toLowerCase().includes(search.toLowerCase()) ||
                                p.description.toLowerCase().includes(search.toLowerCase()) ||
                                p.sku.toLowerCase().includes(search.toLowerCase())
                        )
                    )}
                    className="rounded-2xl bg-amber-600 px-5 py-3 text-white text-xl delay-50 duration-300 ease-in-out 
                    hover:bg-orange-500 hover:-translate-y-1 hover:scale-105 dark:bg-blue-600 dark:hover:bg-sky-500"
                >
                    Search
                </button>
                {session?.user?.token && isAdmin ? <AddProductButton token={session.user.token} /> : <div className="px-5 py-3 ml-auto mr-8"></div>}
            </div>

            <ProductGrid products={filteredProducts} />
        </main>
    );
}

// Server-side fetching
export async function getServerSideProps() {
    const productsData = await getProducts();
    const products = productsData.data || [];
    return { props: { initialProducts: products } };
}
