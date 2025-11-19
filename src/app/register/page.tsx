"use client"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import userRegister from "@/libs/authentication/userRegister";
import { FormControl, MenuItem, Select } from "@mui/material";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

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

    function validateUserInput(name: string, email: string, tel: string, role: string, password: string) {
        const errors: Record<string, string> = {};

        if (!name?.trim()) {
            errors.name = "Please add a name";
        }

        const emailRegex =
            /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
        if (!email?.trim()) {
            errors.email = "Please add an email";
        } else if (!emailRegex.test(email)) {
            errors.email = "Please add a valid email";
        }

        const telRegex = /^[0-9]{10}$/;
        if (!tel?.trim()) {
            errors.tel = "Please add a telephone number";
        } else if (!telRegex.test(tel)) {
            errors.tel = "Telephone number must be 10 digits";
        }

        if (!["staff", "admin"].includes(role)) {
            errors.role = "Invalid role";
        }

        if (!password) {
            errors.password = "Please add a password";
        } else if (password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }

        return errors;
    }

    const handleRegister = async () => {
        const errors = validateUserInput(name, email, tel, role, password)
        if (Object.keys(errors).length > 0) {
            setError(errors.name || errors.email || errors.tel || errors.role || errors.password || "Invalid input");
            toast.error(errors.name || errors.email || errors.tel || errors.role || errors.password || "Invalid input");
            return;
        }

        const res = await userRegister(name, email, tel, role, password);

        if (res?.error) {
            setError(res.error);
            toast.error(res.error)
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