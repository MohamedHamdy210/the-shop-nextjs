"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Product } from "./Products";
import { ArrowUpRight } from "lucide-react";
import Modal from "./Modal";
import { useCartStore } from "@/lib/Cartstore";

const ProductCard = (product: Product) => {
  const [isHover, setIsHover] = useState(false);
  const [modalOpened, setModalOpened] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);
  return (
    <div className="">
      {modalOpened && (
        <Modal
          open={modalOpened}
          product={product}
          onClose={() => {
            setModalOpened(false);
            document.body.style.overflow = "auto";
          }}
        />
      )}
      <div
        className="relative "
        onMouseEnter={() => {
          setIsHover(true);
        }}
        onMouseLeave={() => {
          setIsHover(false);
        }}
        onClick={() => {
          setModalOpened(true);
          document.body.style.overflow = "hidden";
        }}
      >
        <div
          className={` rounded-md w-full h-full bg-[#3A3A3A]/50 absolute ${
            !isHover ? "hidden" : ""
          }  flex flex-col justify-center items-center gap-4 cursor-pointer z-10`}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart({ product, amount: 1 });
            }}
            className=" w-1/2 p-3 text-nowrap cursor-pointer rounded-lg bg-sky-400 px-5 py-3 text-base font-semibold text-white transition hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 
                      dark:bg-sky-300 dark:text-slate-900 dark:hover:bg-sky-600 dark:focus:ring-sky-300"
          >
            Add To Card
          </button>
          <p className=" text-xl  flex items-center    text-white">
            View <ArrowUpRight size={28} />
          </p>
        </div>
        <div
          className="flex flex-col    bg-white dark:bg-slate-800
border border-slate-200 dark:border-slate-700
rounded-lg shadow"
        >
          <Image
            src={product.images[0]}
            alt={product.title}
            width={500}
            height={500}
            className="  w-full drop-shadow-lg "
          />
          <h3
            className="font-semibold text-lg text-slate-900 dark:text-slate-100
                       m-2 line-clamp-1"
          >
            {product.title}
          </h3>
          <p
            className="line-clamp-1 m-2  text-slate-600 dark:text-slate-400
 "
          >
            {product.description}
          </p>
          <div className="flex justify-between p-4 items-center">
            <span
              className="text-sky-600 dark:text-sky-300 font-semibold
"
            >
              $
              {(product.price * (1 - product.discountPercentage / 100)).toFixed(
                2
              )}
            </span>
            <del className="text-slate-600 dark:text-slate-400">
              ${product.price}
            </del>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
