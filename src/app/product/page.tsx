import AddProductButton from "@/components/AddProductButton";
import ProductGrid from "@/components/ProductGrid";
import getProducts from "@/libs/products/getProducts";
import { LinearProgress } from "@mui/material";
import { getServerSession } from "next-auth";
import { Suspense } from "react";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function ProductPage() {

    const products = await getProducts()
    const session = await getServerSession(authOptions)

    return (
        <main className="bg-slate-50 dark:bg-gray-900 mt-18 h-[120vh]">
            <div className="flex flex-row items-center justify-center pt-12">
                <div className="px-5 py-3 mr-auto ml-8"></div>
                <input className="w-[400px] border border-3 border-amber-300 rounded-xl p-3 mx-5 hover:border-amber-500 
                delay-50 duration-300 ease-in-out focus:bg-amber-50 focus:outline-none dark:text-white dark:border-blue-300 
                dark:hover:border-blue-500 dark:focus:bg-sky-800" />
                <button className="rounded-2xl bg-amber-600 px-5 py-3 text-white text-xl delay-50 duration-300 ease-in-out 
                hover:bg-orange-500 hover:-translate-y-1 hover:scale-105 dark:bg-blue-600 dark:hover:bg-sky-500">Search</button>
                {(!session || !session?.user.token) ? <div className="px-5 py-3 ml-auto mr-8"></div> : <AddProductButton token={session?.user.token} />}
            </div>
            <Suspense fallback={<p className="text-xl text-center">Loading . . . <LinearProgress /></p>}>
                <ProductGrid productJson={products} />
            </Suspense>

        </main>
    );
}