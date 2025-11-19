"use client"
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";

export default function ThemeToggleButton({ className }: { className?: string }) {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), [])

    if (!mounted) return null;

    return (
        <div className={className}>
            <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="relative flex items-center w-12 sm:w-14 md:w-16 h-6 sm:h-7 md:h-8 rounded-full bg-gray-300 dark:bg-gray-700 
                transition-colors"
            >
                <span
                    className={`absolute left-1 top-1 w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6 flex items-center justify-center rounded-full bg-white 
                        dark:bg-black transition-transform ${theme === "dark" ? "translate-x-6 sm:translate-x-7 md:translate-x-8" : "translate-x-0"
                        }`}
                >
                    {theme === "dark" ? (
                        <MoonIcon className="w-2 sm:w-3 md:w-4 h-2 sm:h-3 md:h-4 text-cyan-500" />
                    ) : (
                        <SunIcon className="w-2 sm:w-3 md:w-4 h-2 sm:h-3 md:h-4 text-amber-500" />
                    )}
                </span>
            </button>
        </div>
    );
}