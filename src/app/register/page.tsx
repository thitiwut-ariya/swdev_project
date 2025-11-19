"use client"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import userRegister from "@/libs/authentication/userRegister";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [tel, setTel] = useState("");
    const [role, setRole] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();
    const { data: session, status } = useSession();

    useEffect(() => {
        if (status === "authenticated") {
            router.push("/");
        }
    }, [status, router]);

    const handleRegister = async () => {
        if (!name || !email || !tel || !role || !password) {
            setError("Please fill out every field.")
            return
        }

        const res = await userRegister(name, email, tel, role, password);

        if (res?.error) {
            setError(res.error);
        } else {
            window.dispatchEvent(new Event("auth-change"));
            router.push("/");
        }
    };

    return (
        <main className="bg-slate-50 dark:bg-gray-900 mt-18 pt-8 h-[120vh]">
            {error && <p className="text-red-500 dark:text-red-400 mb-2 text-center text-lg">{error}</p>}
            <div className="w-[30%] mx-auto">
                <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Register</h1>

                <input
                    type="name"
                    placeholder="Name"
                    className="w-full border border-gray-950 dark:border-gray-300 p-2 mb-3 rounded-lg placeholder-gray-400 dark:placeholder-gray-500 dark:text-white"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full border border-gray-950 dark:border-gray-300 p-2 mb-3 rounded-lg placeholder-gray-400 dark:placeholder-gray-500 dark:text-white"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="tel"
                    placeholder="Tel"
                    className="w-full border border-gray-950 dark:border-gray-300 p-2 mb-3 rounded-lg placeholder-gray-400 dark:placeholder-gray-500 dark:text-white"
                    value={tel}
                    onChange={(e) => setTel(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border border-gray-950 dark:border-gray-300 p-2 mb-4 rounded-lg placeholder-gray-400 dark:placeholder-gray-500 dark:text-white"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <FormControl fullWidth variant="outlined">
                    <Select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        displayEmpty
                        className="border border-gray-400 dark:border-gray-300 rounded-lg"
                        IconComponent={() => (
                            <KeyboardArrowDownIcon className="text-amber-500 dark:text-cyan-500" />
                        )}
                    >
                        <MenuItem value="" disabled>
                            <div className="text-gray-400 dark:text-gray-500">Select Role</div>
                        </MenuItem>
                        <MenuItem value="admin">
                            <div className="dark:text-white">Admin</div>
                        </MenuItem>
                        <MenuItem value="staff">
                            <div className="dark:text-white">Staff</div>
                        </MenuItem>
                    </Select>
                </FormControl>

                <button
                    onClick={handleRegister}
                    className="w-full bg-amber-600 dark:bg-blue-600 text-white mt-3 py-2 rounded-xl transition hover:bg-orange-500 dark:hover:bg-sky-500 hover:shadow-lg hover:-translate-y-0.5 hover:scale-105"
                >
                    Register
                </button>
            </div>
        </main>
    );
}