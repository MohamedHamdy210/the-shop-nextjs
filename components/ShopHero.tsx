"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";

export default function ShopHero({page}:{page: string}) {
  return (
    <div className="relative hidden md:block h-[340px] w-full overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-black/30 dark:bg-black/40" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                   flex flex-col items-center gap-3 text-white"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <ShoppingCart size={48} className="text-sky-400" />
        </motion.div>

        <h1 className="text-5xl font-semibold">{page}</h1>
        <h2 className="text-2xl">
          <span className="font-semibold">Home</span> &gt; {page}
        </h2>
      </motion.div>

      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/hp.jpg"
          alt="Shop Hero"
          fill
          priority
          className="object-cover object-[10%_8%]"
        />
      </motion.div>
    </div>
  );
}
