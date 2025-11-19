import { ArchiveBoxIcon, ClipboardDocumentListIcon, RocketLaunchIcon, StarIcon, UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-slate-50 dark:bg-gray-900 mt-18 min-h-screen relative overflow-hidden">


      {/* Background Decorations */}
      <div className="absolute top-[-80px] left-[-80px] w-[250px] h-[250px] bg-amber-300/20 dark:bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-amber-400/10 dark:bg-blue-400/10 rounded-full blur-3xl" />


      {/* Hero Section */}
      <div className="w-full h-[35vh] bg-gradient-to-r from-amber-300/40 via-amber-200/20 to-transparent dark:from-blue-600/40 dark:via-blue-500/20 dark:to-transparent flex flex-col justify-center items-center text-center relative">
        <h1 className="text-5xl font-extrabold text-amber-700 dark:text-cyan-300 drop-shadow-md mb-4">
          Inventory Management System
        </h1>


        {/* CTA Button */}
        <Link href="/product" className="mt-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white font-semibold rounded-xl shadow-lg transition-all">
          Get Started
        </Link>
      </div>


      {/* Main Content */}
      <div className="pt-[5vh] px-6 flex flex-col items-center text-center pb-20 relative z-10">


        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-xl mb-10">
          A fast and simplified platform to manage users, products, and stock requests.
        </p>


        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full mt-6 mb-16">
          <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
            <UsersIcon className="w-10 h-10 text-amber-600 dark:text-cyan-400 mb-3 mx-auto" />
            <h3 className="text-xl font-semibold text-amber-600 dark:text-cyan-400 mb-2">User Roles</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">Admins manage products and requests. Staff submit stock-in and stock-out requests.</p>
          </div>


          <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
            <ArchiveBoxIcon className="w-10 h-10 text-amber-600 dark:text-cyan-400 mb-3 mx-auto" />
            <h3 className="text-xl font-semibold text-amber-600 dark:text-cyan-400 mb-2">Product Control</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">View all available products anytime. Admins can create, update, and delete items.</p>
          </div>


          <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
            <ClipboardDocumentListIcon className="w-10 h-10 text-amber-600 dark:text-cyan-400 mb-3 mx-auto" />
            <h3 className="text-xl font-semibold text-amber-600 dark:text-cyan-400 mb-2">Stock Requests</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">Staff submit changes. Admins review, approve, or deny stock requests instantly.</p>
          </div>
        </div>


        {/* What's New Section */}
        <div className="max-w-3xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <RocketLaunchIcon className="w-6 h-6 text-amber-600 dark:text-cyan-400" />
            <h2 className="text-2xl font-bold text-amber-700 dark:text-cyan-300">What&apos;s New</h2>
          </div>


          <ul className="text-left space-y-3 text-gray-700 dark:text-gray-300">
            <li className="flex items-start gap-2">
              <StarIcon className="w-5 h-5 text-amber-600 dark:text-cyan-400 mt-1" />
              <p>Added new dashboard layout with quick insights.</p>
            </li>


            <li className="flex items-start gap-2">
              <StarIcon className="w-5 h-5 text-amber-600 dark:text-cyan-400 mt-1" />
              <p>Improved product update workflow for admins.</p>
            </li>


            <li className="flex items-start gap-2">
              <StarIcon className="w-5 h-5 text-amber-600 dark:text-cyan-400 mt-1" />
              <p>Stock request approval now displays full change history.</p>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
