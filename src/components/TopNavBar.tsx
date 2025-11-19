import Link from "next/link";
import ThemeToggleButton from "./ThemeToggleButton";
import AuthStatus from "./AuthStatus";

export default function TopNavBar() {
    return (
        <div className="fixed top-0 right-0 left-0 bg-white dark:bg-black z-30 h-[8vh] flex flex-row items-center justify-between px-2 sm:px-4 md:px-8">
            <nav className="flex flex-row items-center gap-1 sm:gap-2 md:gap-4 flex-1">
                <Link href="/" className="font-medium text-amber-500 dark:text-cyan-500 text-xs sm:text-base md:text-lg lg:text-xl text-center
                hover:font-bold hover:text-amber-600 dark:hover:text-cyan-400 px-1 sm:px-2 md:px-3">
                    Home
                </Link>
                <Link href="/product" className="font-medium text-amber-500 dark:text-cyan-500 text-xs sm:text-base md:text-lg lg:text-xl text-center
                hover:font-bold hover:text-amber-600 dark:hover:text-cyan-400 px-1 sm:px-2 md:px-3">
                    Products
                </Link>
                <Link href="/request" className="font-medium text-amber-500 dark:text-cyan-500 text-xs sm:text-base md:text-lg lg:text-xl text-center
                hover:font-bold hover:text-amber-600 dark:hover:text-cyan-400 px-1 sm:px-2 md:px-3">
                    Requests
                </Link>
                <Link href="/user" className="font-medium text-amber-500 dark:text-cyan-500 text-xs sm:text-base md:text-lg lg:text-xl text-center
                hover:font-bold hover:text-amber-600 dark:hover:text-cyan-400 px-1 sm:px-2 md:px-3">
                    Profile
                </Link>
            </nav>
            <div className="flex flex-row items-center gap-1 sm:gap-2">
                <AuthStatus />
                <ThemeToggleButton className="flex-shrink-0" />
            </div>
        </div>
    );
}