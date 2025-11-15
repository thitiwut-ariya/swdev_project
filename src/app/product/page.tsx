import ProductItem from "@/components/ProductItem";

export default function ProductPage() {
    return (
        <main className="bg-slate-50 dark:bg-gray-900 mt-18 h-[120vh]">
            <div className="flex flex-row items-center justify-center pt-7">
                <input className="w-[400px] border border-3 border-amber-300 rounded-xl p-3 mx-5 hover:border-amber-500 
                delay-50 duration-300 ease-in-out focus:bg-amber-50 focus:outline-none dark:text-white dark:border-blue-300 
                dark:hover:border-blue-500 dark:focus:bg-sky-800" />
                <button className="rounded-2xl bg-amber-600 px-5 py-3 text-white text-xl delay-50 duration-300 ease-in-out 
                hover:bg-orange-500 hover:-translate-y-1 hover:scale-105 dark:bg-blue-600 dark:hover:bg-sky-500">Search</button>
            </div>
            <div className="grid grid-cols-4 gap-y-24 mt-12 justify-items-center">
                <ProductItem />
                <ProductItem />
                <ProductItem />
                <ProductItem />
                <ProductItem />
            </div>
        </main>
    );
}