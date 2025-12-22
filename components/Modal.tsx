import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Star } from "lucide-react";
import ProductGallery from "./ProductGallery ";
import { useCartStore } from "@/lib/Cartstore";
import { Product } from "./Products";


export default function AnimatedProductModal({
  open,
  product,
  onClose,
}: {
  open: boolean;
  product: Product;
  onClose: () => void;
}) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [quantity, setQuantity] = React.useState(1);
  function increaseQuantity() {
    setQuantity((prev) => prev + 1);
  }
  function decreaseQuantity() {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  }
  if (!product) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative my-auto w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-slate-900 shadow-xl dark:bg-slate-800 dark:text-slate-100 scroll"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-700">
              <h2 className="text-xl font-semibold">{product.title}</h2>
              <button
                onClick={onClose}
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
              {/* Gallery */}
              <div className="">
                <ProductGallery images={product.images} />
              </div>

              {/* Details */}
              <div className="space-y-4">
                {/* Rating */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < product.rating
                          ? "fill-sky-400 text-sky-400 dark:fill-sky-300 dark:text-sky-300"
                          : "text-slate-300 dark:text-slate-600"
                      }
                    />
                  ))}
                </div>

                {/* Price */}
                <div className="text-2xl font-bold text-sky-500 dark:text-sky-300 flex items-center justify-between">
                  $
                  {(
                    product.price *
                    (1 - product.discountPercentage / 100)
                  ).toFixed(2)}
                  <del className="text-slate-600 dark:text-slate-400">
                    ${product.price}
                  </del>
                </div>

                {/* Description */}
                <p className="text-slate-600 dark:text-slate-400">
                  {product.description}
                </p>

                {/* Meta */}
                <div className="text-sm space-y-1">
                  <p>
                    <span className="font-medium">SKU:</span> {product.sku}
                  </p>
                  <p>
                    <span className="font-medium">Category:</span>{" "}
                    {product.category}
                  </p>
                  <p>
                    <span className="font-medium">Tags:</span>{" "}
                    {product.tags.join(", ")}
                  </p>
                </div>

                {/* Quantity */}
                <div className="mt-4 flex items-center gap-4 ">
                  <div className="flex items-center justify-center border   gap-4 rounded-md ">
                    <div className="cursor-pointer hover:bg-sky-400 px-1 py-3 rounded">
                      <Minus onClick={decreaseQuantity} />
                    </div>
                    <input
                      type="text"
                      className="border-none text-center w-1/2  "
                      disabled
                      value={quantity}
                    />
                    <div className="cursor-pointer hover:bg-sky-400 px-1 py-3 rounded">
                      <Plus onClick={increaseQuantity} />
                    </div>
                  </div>

                  {/* Actions */}
                  <button
                    onClick={() => {
                      addToCart({ product, amount: quantity });
                      setQuantity(1);
                      onClose();
                    }}
                    className=" cursor-pointer select-none text-nowrap w-full rounded-lg bg-sky-400 px-5 py-3 text-base font-semibold text-white transition hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 dark:bg-sky-300 dark:text-slate-900 dark:hover:bg-sky-600 dark:focus:ring-sky-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="border-t border-slate-200 px-6 py-4 dark:border-slate-700">
              <h3 className="mb-4 text-lg font-semibold">Reviews</h3>
              <div className="space-y-4 ">
                {product.reviews.map((review, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                      <div>
                        <p className="font-medium">{review.reviewerName}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {review.reviewerEmail}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, r) => (
                          <Star
                            key={r}
                            size={18}
                            className={
                              r < review.rating
                                ? "fill-sky-400 text-sky-400 dark:fill-sky-300 dark:text-sky-300"
                                : "text-slate-300 dark:text-slate-600"
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
