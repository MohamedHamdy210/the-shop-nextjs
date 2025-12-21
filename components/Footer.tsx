import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="flex mb-2 border-t-2 py-6 px-8">
        <div className="flex flex-col gap-8  md:w-1/3 p-2">
          <h1 className="font-bold text-lg md:text-2xl">The Shop </h1>
          <p className="text-gray-400 ">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam
            amet quas dolores deleniti.
          </p>
        </div>
        <div className="flex flex-col gap-8 w-1/3">
          <h4 className="font-semibold text-lg md:text-xl text-slate-500 dark:text-slate-400">
            Links{" "}
          </h4>
          <Link
            href="/"
            className=" font-medium text-lg md:text-xl hover:underline "
          >
            Home
          </Link>
          <Link
            href="/shop"
            className=" font-medium text-lg md:text-xl hover:underline "
          >
            Shop
          </Link>
          <Link
            href="/"
            className=" font-medium text-lg md:text-xl hover:underline "
          >
            About
          </Link>
          <Link
            href="/"
            className=" font-medium text-lg md:text-xl hover:underline "
          >
            Contact
          </Link>
        </div>
        <div className="hidden md:flex flex-col gap-8 w-1/3">
          <h4 className="font-semibold  text-lg md:text-xl text-slate-500 dark:text-slate-400">
            Help{" "}
          </h4>
          <Link
            href="/"
            className=" font-medium text-nowrap text-lg md:text-xl hover:underline "
          >
            Payment Options
          </Link>
          <Link
            href="/"
            className=" font-medium text-lg md:text-xl hover:underline "
          >
            Returns
          </Link>
          <Link
            href="/"
            className=" font-medium text-lg md:text-xl hover:underline "
          >
            Privacy Policies
          </Link>
        </div>
        <div className=" hidden md:flex flex-col gap-8 w-1/3">
          <h4 className="font-semibold text-lg md:text-xl text-slate-500 dark:text-slate-400">
            Newsletter{" "}
          </h4>
          <div className="flex gap-2">
            <input
              type="text"
              name=""
              id=""
              className="border-b   border-slate-500 focus:outline-none "
              placeholder="Enter Your Email Address"
            />
            <button className="border-b border-slate-500">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="border-t-2 mx-8 py-4">
        @2025 The Shop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
