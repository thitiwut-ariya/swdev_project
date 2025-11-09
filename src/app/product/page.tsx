import ProductItem from "@/components/ProductItem";
import { Button, Input } from "@mui/material";

export default function ProductPage() {
    return (
        <main className="bg-slate-50 mt-20 h-[100vh]">
            <div className="flex flex-row items-center justify-center pt-5">
                <input className="w-[300px] border border-2 border-amber-300 rounded-xl p-2 mx-5 focus:bg-amber-50" />
                <button className="rounded-xl bg-amber-600 px-3 py-2 text-white text-lg delay-50 duration-300 ease-in-out 
                hover:bg-orange-500 hover:-translate-y-1 hover:scale-110">Search</button>
            </div>
            <div className="grid grid-cols-4 gap-y-12 mt-12 justify-items-center">
                <ProductItem />
                <ProductItem />
                <ProductItem />
                <ProductItem />
                <ProductItem />
            </div>
        </main>
    );
}