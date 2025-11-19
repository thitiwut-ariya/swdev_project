"use client"
import { motion } from "framer-motion";
import { EnvelopeIcon, LockClosedIcon, PhoneIcon, ShieldCheckIcon, UserIcon } from "@heroicons/react/24/solid";
import { useEffect, useState } from "react";

export default function ProfileDetailClient({ name, email, tel, role }: {
  name: string, email: string, tel: string, role: string
}) {

  return (
    <main className="bg-slate-100 dark:bg-gray-900 min-h-screen mt-18 py-14 px-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl mx-auto"
      >

        {/* Main Card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden p-8">

          {/* Header */}
          <div className="flex items-center gap-6">
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 dark:from-cyan-400 dark:to-cyan-600 flex items-center justify-center shadow-lg">
              <UserIcon className="text-white" />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">{name}</h1>
            </div>
          </div>

          {/* Info Section */}

          <EnvelopeIcon className="h-10 w-10 mt-6 text-amber-600 dark:text-cyan-300" />
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
            <p className="text-gray-800 dark:text-gray-200 font-medium">{email}</p>
          </div>

          <PhoneIcon className="h-10 w-10 mt-6 text-amber-600 dark:text-cyan-300" />
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Telephone</p>
            <p className="text-gray-800 dark:text-gray-200 font-medium">{tel}</p>
          </div>

          <ShieldCheckIcon className="h-10 w-10 mt-6 text-amber-600 dark:text-cyan-300" />
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Role</p>
            <p className="text-gray-800 dark:text-gray-200 font-medium capitalize">{role}</p>
          </div>

        </div>
      </motion.div>
    </main>
  );
}
