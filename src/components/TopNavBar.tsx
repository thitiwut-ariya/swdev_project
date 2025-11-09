import Link from "next/link";

export default function TopNavBar() {
    return (
        <div className="fixed top-0 right-0 left-0 bg-white z-30 h-[8vh] flex flex-row ">
            <Link href="/" className="font-medium text-amber-500 text-xl w-[100px] text-center my-auto mx-8 
            hover:font-bold hover:text-amber-600">
                Home
            </Link>
            <Link href="/product" className="font-medium text-amber-500 text-xl w-[100px] text-center my-auto mx-8 
            hover:font-bold hover:text-amber-600">
                Products
            </Link>
            <Link href="/request" className="font-medium text-amber-500 text-xl w-[100px] text-center my-auto mx-8 
            hover:font-bold hover:text-amber-600">
                Requests
            </Link>
            <Link href="/user" className="font-medium text-amber-500 text-xl w-[100px] text-center my-auto mx-8 
            hover:font-bold hover:text-amber-600">
                Profile
            </Link>
        </div>
    );
}