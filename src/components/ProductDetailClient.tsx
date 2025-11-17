"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "../../interfaces";
import EditProductButton from "./EditProductButton";

export default function ProductDetailClient({ product, isAdmin, token }: { product: Product, isAdmin: boolean, token: string }) {
  // Lightbox / modal state
  const [isOpen, setIsOpen] = useState(false);

  // Animated price counter
  const [displayPrice, setDisplayPrice] = useState(product?.price ?? 0);

  useEffect(() => {
    // animate price when product changes
    if (!product) return;
    const start = 0;
    const end = product.price;
    const duration = 600; // ms
    let startTime: number | null = null;
    function step(ts: number) {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const t = Math.min(1, elapsed / duration);
      const current = Math.round(start + (end - start) * t);
      setDisplayPrice(current);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [product]);

  // keyboard close for modal
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Skeleton UI while null
  if (!product) {
    return (
      <main className="min-h-screen mt-18 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl animate-pulse">
          <div className="h-[260px] rounded-xl bg-gray-200 dark:bg-gray-700 mb-6" />
          <div className="h-8 w-3/4 rounded bg-gray-200 dark:bg-gray-700 mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-48 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="space-y-3">
              <div className="h-6 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-6 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-6 rounded bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  const lowStock = product.stockQuantity <= 5; // customizable

  return (
    <main className="bg-slate-50 dark:bg-gray-900 min-h-screen mt-18 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-5xl mx-auto"
      >
        {/* Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="md:flex">
            {/* Left: Image */}
            <div className="md:w-1/2 relative p-6 flex items-center justify-center">
              {/* Note: Next Image requires proper remoteDomains in next.config.js for external images */}
              <Image
                src={product.picture}
                alt={`${product.name} image`}
                width={900}
                height={600}
                className="object-cover w-full h-[360px] md:h-[420px]"
              />
              {/* stock + active badges */}
              <div className="absolute top-4 left-4">
                <div className={`px-3 py-1 rounded-full text-md font-medium ${product.isActive ? "bg-green-600 text-white" : "bg-gray-400 text-white"}`}>
                  {product.isActive ? "Active" : "Inactive"}
                </div>
              </div>
            </div>

            {/* Right: Details */}
            <div className="md:w-1/2 p-8 flex flex-col justify-between">
              <div>
                <h1 className="text-3xl font-extrabold text-amber-600 dark:text-cyan-300 mb-2">{product.name}</h1>
                <p className="text-md text-gray-500 dark:text-gray-400 mb-6">{product.category} • <span className="font-medium text-gray-700 dark:text-gray-200">{product.sku}</span></p>

                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.08 } }
                  }}
                >
                  <motion.div variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0 } }} className="mb-4">
                    <div className="inline-block bg-amber-50 dark:bg-gray-700/40 px-4 py-2 rounded-xl border border-amber-100 dark:border-gray-600">
                      <p className="text-lg text-amber-600 dark:text-cyan-300">Price</p>
                      <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{displayPrice.toLocaleString()} ฿</div>
                    </div>
                  </motion.div>

                  <motion.div variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0 } }} className="mb-4">
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-600">
                      <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">Description</p>
                      <p className="mt-2 text-md text-gray-600 dark:text-gray-300">{product.description}</p>
                    </div>
                  </motion.div>

                  <motion.div variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0 } }} className="grid grid-cols-2 gap-3 mt-3">
                    <div className="py-3 px-4 rounded-xl bg-white dark:bg-gray-700/30 border border-gray-100 dark:border-gray-600">
                      <p className="text-lg text-gray-600 dark:text-gray-300">Stock</p>
                      <p className="font-medium text-md text-gray-500 dark:text-gray-400">{product.stockQuantity} {product.unit}</p>
                    </div>
                    <div className="py-3 px-4 rounded-xl bg-white dark:bg-gray-700/30 border border-gray-100 dark:border-gray-600">
                      <p className="text-lg text-gray-600 dark:text-gray-300">Category</p>
                      <p className="font-medium text-md text-gray-500 dark:text-gray-400">{product.category}</p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <div className="flex gap-3">
                  {isAdmin && (
                    <EditProductButton token={token} id={product.id} />
                  )}

                  {token !== "" && <motion.button
                    whileTap={{ scale: 0.98 }}
                    whileHover={{ translateY: -3 }}
                    className="rounded-2xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white px-6 py-3 font-medium"
                  >
                    Request Stock
                  </motion.button>}
                </div>

                <div className="text-right text-sm text-gray-500 dark:text-gray-400">
                  <p>Product ID: <span className="font-mono text-xs">{product.id}</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating action bar for mobile */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-[90%] max-w-2xl sm:hidden z-40"
          >
            <div className="bg-white dark:bg-gray-800 rounded-full p-3 flex items-center justify-between shadow-lg border border-gray-200 dark:border-gray-700">
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Price</div>
                <div className="font-bold text-lg text-gray-900 dark:text-gray-100">{displayPrice} ฿</div>
              </div>
              <div className="flex gap-3">
                {/* <button onClick={() => onRequest ? onRequest(product) : alert("Requested (demo)")} className="px-4 py-2 rounded-full bg-white border border-gray-200 dark:bg-gray-700">Request</button>
                            <button onClick={() => onAdd ? onAdd(product) : alert("Added (demo)")} className="px-4 py-2 rounded-full bg-amber-600 text-white">Add</button> */}
              </div>
            </div>
          </motion.div>

          {/* Image Lightbox */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
              >
                <motion.div
                  className="w-[90%] max-w-4xl h-[80vh] bg-transparent relative"
                  initial={{ scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 10 }}
                  onClick={(e: { stopPropagation: () => any; }) => e.stopPropagation()}
                >
                  <Image src={product.picture} alt={product.name} fill className="object-contain" />
                  <button aria-label="Close" onClick={() => setIsOpen(false)} className="absolute top-6 right-6 rounded-full bg-black/40 text-white p-2">✕</button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </main>
  );
}
