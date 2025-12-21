// app/components/ui/CartPreview.tsx
"use client";
import { CartItem, useCartStore } from "@/lib/Cartstore";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function CartPreview({ open, onClose }: { open: boolean; onClose: () => void }) {
  const cartItems = useCartStore((s) => s.cartItems);
  const total = useCartStore((s) => s.totalPrice());

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="absolute right-0 mt-2 w-80 bg-slate-50 dark:bg-slate-900 
  border border-slate-200 dark:border-slate-700 
  text-slate-900 dark:text-slate-100
  rounded-xl  shadow-xl p-3 z-40  "
        >
          {cartItems.length === 0 ? (
            <div className="p-4 text-center">Your cart is empty.</div>
          ) : (
            <>
              <ul className="space-y-2 max-h-48 overflow-auto scroll">
                {cartItems.map((it: CartItem) => (
                  <li key={it.product.id} className="flex items-center gap-3">
                    <Image
                      src={it.product.thumbnail || "/placeholder.png"}
                      alt={it.product.title}
                      width={600}
                      height={600}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-medium">
                        {it.product.title}
                      </div>
                      <div className="text-xs text-gray-500">
                        $
                        {(
                          it.product.price *
                          (1 - it.product.discountPercentage / 100)
                        ).toFixed(2)}{" "}
                        x {it.amount}
                      </div>
                    </div>
                    <div className="text-sm font-semibold">
                      $
                      {(
                        it.product.price *
                        (1 - it.product.discountPercentage / 100) *
                        it.amount
                      ).toFixed(2)}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-3 border-t pt-3 flex items-center justify-between">
                <div className="text-sm">Total</div>
                <div className="font-semibold">${total.toFixed(2)}</div>
              </div>

              <div className="mt-3 flex gap-2" onClick={onClose}>
                <Link
                
                  href="/cart"
                  className="flex-1 text-center py-2  border border-slate-200 text-slate-900 hover:bg-slate-200
  dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-700
  px-4 rounded"
                >
                  View Cart
                </Link>
                <Link
                  href="/checkout"
                  className="flex-1 text-center py-2 bg-sky-400 hover:bg-sky-500 text-white
                           dark:hover:bg-sky-600
                            font-medium px-4  rounded"
                >
                  Checkout
                </Link>
              </div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
