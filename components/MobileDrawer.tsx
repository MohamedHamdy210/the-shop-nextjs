
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { X, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/Cartstore"; 
import { usePathname } from "next/navigation";

const categories = [
  { label: "Mobile Accessories", path: "mobile-accessories" },
  { label: "Home Decoration", path: "home-decoration" },
  { label: "Mens Shirts", path: "mens-shirts" },
  { label: "Mens Shoes", path: "mens-shoes" },
  { label: "Womens Bags", path: "womens-bags" },
  { label: "Womens Dresses", path: "womens-dresses" },
];

export default function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const totalItems = useCartStore((s) => s.totalItems());
  const page = usePathname().toString();
  console.log(page)
  return (
    <motion.div
      initial={{ x: "-100%" }}
      animate={{ x: open ? 0 : "-100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`fixed inset-y-0 left-0 z-50 w-80 bg-slate-50 dark:bg-slate-900
                text-slate-900 dark:text-slate-100
                border-b border-slate-200 dark:border-slate-700 shadow-lg`}
    >
      <div className="p-4 flex items-center justify-between">
        <h3 className="font-bold text-lg">Menu</h3>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X />
        </button>
      </div>

      <div className="px-4 space-y-3">
        <Link
          onClick={onClose}
          href="/"
          className={`block rounded-md p-2 ${
            page === "/" ? "bg-slate-200 dark:bg-slate-700 " : ""
          } `}
        >
          Home
        </Link>
        <Link
          onClick={onClose}
          href="/shop"
          className={`block rounded-md p-2 ${
            page === "/shop" ? "bg-slate-200 dark:bg-slate-700 " : ""
          } `}
        >
          Shop
        </Link>
        <div className="pt-2">
          <div className="text-sm font-semibold mb-2">Categories</div>
          <div className="space-y-1">
            {categories.map((c) => (
              <Link
                key={c.path}
                onClick={onClose}
                href={`/categories/${c.path}`}
                className="block py-2 pl-2 rounded text-slate-900 dark:text-slate-100
  hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
        <Link
          onClick={onClose}
          href="/contact"
          className={`block rounded-md p-2 ${
            page === "/contact" ? "bg-slate-200 dark:bg-slate-700 " : ""
          } `}
        >
          Contact
        </Link>
        
        <div
          className={`block rounded-md p-2  border-t mt-4 ${
            page === "/cart" ? "bg-slate-200 dark:bg-slate-700 " : ""
          } `}
        >
          <Link
            onClick={onClose}
            href="/cart"
            className="flex items-center gap-2 py-2"
          >
            <ShoppingCart /> <span>Cart</span>{" "}
            <span className="ml-auto font-semibold">{totalItems}</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
