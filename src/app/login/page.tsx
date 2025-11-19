"use client"
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();
    const { data: session, status } = useSession();

    useEffect(() => {
        if (status === "authenticated") {
            router.push("/");
        }
    }, [status, router]);

    function validateUserInput(email: string, password: string) {
        const errors: Record<string, string> = {};

        const emailRegex =
            /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
        if (!email?.trim()) {
            errors.email = "Please add an email";
        } else if (!emailRegex.test(email)) {
            errors.email = "Please add a valid email";
        }

        if (!password) {
            errors.password = "Please add a password";
        } else if (password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }

        return errors;
    }

    const handleLogin = async () => {
        const errors = validateUserInput(email, password)
        if (Object.keys(errors).length > 0) {
            setError(errors.name || errors.email || errors.tel || errors.role || errors.password || "Invalid input");
            toast.error(errors.name || errors.email || errors.tel || errors.role || errors.password || "Invalid input");
            return;
        }

        const res = await signIn("credentials", {
            redirect: false,
            email,
            password,
        });

        if (res?.error) {
            setError(res.error);
            toast.error(res.error)
        } else {
            window.dispatchEvent(new Event("auth-change"));
            router.push("/");
        }
    };

    return (
        <main className="bg-slate-50 dark:bg-gray-900 mt-18 h-[120vh]">
            {error && <p className="text-red-500 dark:text-red-400 pt-8 text-center text-lg">{error}</p>}
            <div className="w-[30%] mx-auto pt-4">
                <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Login</h1>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full border border-gray-950 dark:border-gray-300 p-2 mb-3 rounded-lg placeholder-gray-400 dark:placeholder-gray-500 dark:text-white"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border border-gray-950 dark:border-gray-300 p-2 mb-3 rounded-lg placeholder-gray-400 dark:placeholder-gray-500 dark:text-white"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-amber-600 dark:bg-blue-600 text-white py-2 rounded-xl transition hover:bg-orange-500 dark:hover:bg-sky-500 hover:shadow-lg hover:-translate-y-0.5 hover:scale-105"
                >
                    Login
                </button>

                <div className="flex items-center my-4">
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                    <span className="mx-2 text-gray-500 dark:text-gray-400">or</span>
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                </div>

                <button
                    onClick={() => { router.push("/register") }}
                    className="w-full bg-amber-600 dark:bg-blue-600 text-white py-2 rounded-xl transition hover:bg-orange-500 dark:hover:bg-sky-500 hover:shadow-lg hover:-translate-y-0.5 hover:scale-105"
                >
                    Create an account
                </button>
            </div>
        </main>
    );
}