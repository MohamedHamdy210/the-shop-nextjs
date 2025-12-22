"use client";

import { useCartStore } from "@/lib/Cartstore";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Cart = () => {
  const cart = useCartStore((s) => s.cartItems);
  const cartTotal = useCartStore((s) => s.totalPrice);
  const removeFromCart = useCartStore((s) => s.removeFromCart);

  return (
    <div className="flex flex-col items-center justify-between gap-8 p-8 md:flex-row">
      {/* CART TABLE */}
      <div className="w-full md:w-[65%] flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

        {/* SCROLL WRAPPER */}
        <div className="h-80 overflow-x-auto md:overflow-x-hidden overflow-y-hidden md:overflow-y-auto scroll ">
          {/* GRID */}
          <div className="grid min-w-[720px] grid-cols-6 gap-4">
            {/* HEADER */}
            <div className="sticky top-0 z-10 col-span-full grid grid-cols-6 gap-4 rounded-md text-slate-100 bg-sky-400 dark:bg-sky-600 font-semibold text-lg text-center py-3 border border-sky-500 ">
              <div className=""></div>
              <div>Product</div>
              <div>Price</div>
              <div>Quantity</div>
              <div>SubTotal</div>
              <div></div>
            </div>

            {/* ROWS */}
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="col-span-full grid grid-cols-6 gap-4 items-center text-center py-3 border-b border-slate-200 dark:border-slate-700"
              >
                <div className="flex justify-center">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.title}
                    width={70}
                    height={70}
                    className="rounded-md"
                  />
                </div>

                <div className=" line-clamp-1">{item.product.title}</div>

                <div>
                  {(
                    item.product.price *
                    (1 - item.product.discountPercentage / 100)
                  ).toFixed(2)}
                </div>

                <div>{item.amount}</div>

                <div>
                  {(
                    item.product.price *
                    (1 - item.product.discountPercentage / 100) *
                    item.amount
                  ).toFixed(2)}
                </div>

                <div className="flex justify-center">
                  <Trash2
                    color="red"
                    className="cursor-pointer"
                    onClick={() => removeFromCart(item.product.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TOTAL BOX */}
      <div className="w-full md:w-[30%] h-80 rounded-md text-slate-100 bg-sky-400 dark:bg-sky-600 border border-sky-500 p-6 flex flex-col items-center justify-between">
        <h2 className="font-bold text-2xl text-slate-900 dark:text-slate-100">
          Cart Total
        </h2>

        <h3 className="text-xl text-slate-700 dark:text-slate-300">
          Total:
          <span className="ml-2 font-semibold text-slate-900 dark:text-slate-100">
            {cartTotal().toFixed(2)}$
          </span>
        </h3>

        <Link
          href="/checkout"
          className="text-xl min-w-1/2  my-5 py-4  
         rounded-lg text-center
         bg-white text-sky-500
         font-semibold
         px-6 
         transition
         hover:bg-slate-200
         focus:outline-none
         focus:ring-2 focus:ring-white
         cursor-pointer
       "
        >
          Check Out
        </Link>
      </div>
    </div>
  );
};

export default Cart;
