"use client"
import { useSession, signIn, signOut } from "next-auth/react";

export default function AuthStatus({ className }: { className?: string }) {
  const { data: session, status } = useSession();

  const baseClasses = "font-medium text-amber-500 dark:text-cyan-500 text-xs sm:text-base md:text-lg lg:text-xl text-center hover:font-bold hover:text-amber-600 dark:hover:text-cyan-400 flex-shrink-0 px-1 sm:px-2 md:px-3";

  if (status === "loading") {
    return <div className={`${className ?? ""} ${baseClasses}`}>...</div>;
  }

  if (session) {
    return (
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className={`${className ?? ""} ${baseClasses}`}
      >
        Logout
      </button>
    );
  }

  return (
    <button
      onClick={() => signIn()}
      className={`${className ?? ""} ${baseClasses}`}
    >
      Login
    </button>
  );
}