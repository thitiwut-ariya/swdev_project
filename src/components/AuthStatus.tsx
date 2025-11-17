"use client"
import { useSession, signIn, signOut } from "next-auth/react";

export default function AuthStatus({ className }: { className?: string }) {
  const { data: session, status } = useSession();

  const baseClasses = "font-medium text-amber-500 dark:text-cyan-500 text-xl w-[100px] text-center my-auto mx-8 hover:font-bold hover:text-amber-600 dark:hover:text-cyan-400";

  if (status === "loading") {
    return <div className={`${className ?? ""} ${baseClasses}`}>...</div>;
  }

  if (session) {
    return (
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className={`${className ?? ""} ${baseClasses} ml-auto`}
      >
        Logout
      </button>
    );
  }

  return (
    <button
      onClick={() => signIn()}
      className={`${className ?? ""} ${baseClasses} ml-auto`}
    >
      Login
    </button>
  );
}
