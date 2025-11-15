import Link from "next/link";

export default function UserPage() {
    return (
        <main className="bg-slate-50 dark:bg-gray-800 mt-18 h-[120vh]">
            <Link href="/api/auth/signout" className="font-medium text-amber-500 dark:text-cyan-500 text-xl w-[100px] text-center my-auto mx-8 
            hover:font-bold hover:text-amber-600 dark:hover:text-cyan-400">
                Logout
            </Link>
        </main>
    );
}