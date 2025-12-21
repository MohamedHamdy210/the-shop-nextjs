"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const router =useRouter()
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/shop?query=${encodeURIComponent(query)}`);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center p-4"
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="w-full max-w-2xl bg-slate-50 dark:bg-slate-800 rounded-md shadow-xl p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Search products</h3>
              <button
                onClick={onClose}
                aria-label="Close"
                className="p-1 rounded hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products, brands, categories..."
                className="flex-1   px-2 sm:px-4 py-3 input
  rounded-lg "
              />
              <button
                type="submit"
                className=" bg-sky-400 hover:bg-sky-500 text-white
  dark:bg-sky-300 dark:hover:bg-sky-600
  font-medium  px-2 sm:px-4 py-2 rounded-lg cursor-pointer"
              >
                Search
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
