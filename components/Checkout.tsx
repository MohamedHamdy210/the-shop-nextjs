"use client";

import { useCartStore } from "@/lib/Cartstore";
import Image from "next/image";

export default function Checkout() {
  const cart = useCartStore((s) => s.cartItems);
  const cartTotal = useCartStore((s) => s.totalPrice);

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {/* LEFT — Shipping & Info */}
      <div className="md:col-span-2 space-y-6">
        {/* Shipping Info */}
        <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800">
          <h2 className="mb-4 text-xl font-semibold">Shipping Information</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input placeholder="Full Name" className="input" />
            <input placeholder="Email" className="input" />
            <input placeholder="Address" className="input md:col-span-2" />
            <input placeholder="City" className="input" />
            <input placeholder="Postal Code" className="input" />
          </div>
        </section>

        {/* Order Items */}
        <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800  ">
          <h2 className="mb-4 text-xl font-semibold">Order Items</h2>

          <div className="space-y-4 max-h-80 overflow-y-auto scroll p-2 ">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-4 border-b border-slate-200 pb-4 last:border-none dark:border-slate-700"
              >
                <Image
                  src={item.product.images[0]}
                  alt={item.product.title}
                  width={60}
                  height={60}
                  className="rounded-lg"
                />

                <div className="flex-1">
                  <p className="font-medium line-clamp-1">
                    {item.product.title}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Qty: {item.amount}
                  </p>
                </div>

                <p className="font-semibold">
                  $
                  {(
                    item.product.price *
                    (1 - item.product.discountPercentage / 100) *
                    item.amount
                  ).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* RIGHT — Summary */}
      <aside className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800 h-fit">
        <h2 className="mb-6 text-xl font-semibold">Order Summary</h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
            <span>${cartTotal().toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Shipping</span>
            <span>$0.00</span>
          </div>

          <div className="flex justify-between font-semibold text-lg border-t border-slate-200 pt-4 dark:border-slate-700">
            <span>Total</span>
            <span>${cartTotal().toFixed(2)}</span>
          </div>
        </div>

        <button
          className="
            mt-6 w-full rounded-lg
            bg-sky-400 py-3 text-lg font-semibold text-white
            transition hover:bg-sky-500
            focus:outline-none focus:ring-2 focus:ring-sky-400
            dark:bg-sky-300 dark:text-slate-900
            dark:hover:bg-sky-600 dark:focus:ring-sky-300
            cursor-pointer
          "
        >
          Place Order
        </button>
      </aside>
    </div>
  );
}
