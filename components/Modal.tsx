// "use client";
// import React, { useState } from "react";
// import ProductGallery from "./ProductGallery ";
// import { X, Star, Plus, Minus, CircleUserRound } from "lucide-react";
// import { Product } from "./Products";
// import { useCartStore } from "@/lib/Cartstore";
// import { motion, AnimatePresence } from "framer-motion";

// const Modal = ({
//   product,
//   setModalOpened,
// }: {
//   product: Product;
//   setModalOpened: React.Dispatch<React.SetStateAction<boolean>>;
// }) => {
//   const [quantity, setQuantity] = useState(0);
//   const addToCart = useCartStore((state) => state.addToCart);
//   const increaseQuantity = () => {
//     setQuantity((prev) => prev + 1);
//   };
//   const decreaseQuantity = () => {
//     setQuantity((prev) => (prev > 0 ? prev - 1 : 0));
//   };

//   return (
//     <motion.div
//           initial={{ opacity: 0, y: -6 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: -6 }}
//       className="w-screen fixed top-0 left-0 h-full z-15 bg-black/50 flex items-center justify-center"
//       onClick={() => {
//         setModalOpened(false);
//         document.body.style.overflow = "auto";
//       }}
//     >
//       {" "}
//       <div
//         className="  w-[85%] h-[90%] bg-white relative  p-8 rounded-md overflow-y-auto"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <X
//           color="#B88E2F"
//           className="absolute top-5 right-6 cursor-pointer"
//           onClick={() => {
//             setModalOpened(false);
//             document.body.style.overflow = "auto";
//           }}
//         />
//         <div className="flex gap-2 border-b  ">
//           <ProductGallery images={product.images} />
//           <div className=" w-[75%] flex flex-col  gap-4">
//             <h2 className="text-2xl font-semibold ">{product.title}</h2>
//             <span className="text-gray-500 text-xl">
//               {(
//                 product.price -
//                 (product.discountPercentage / 100) * product.price
//               ).toFixed(2)}
//               $
//             </span>
//             <div className="flex gap-2 items-center">
//               {" "}
//               <span className="flex  gap-2 items-center">
//                 <span className=" text-[#B88E2F] font-semibold text-lg">
//                   {product.rating.toFixed(1)}
//                 </span>
//                 <Star fill="#FFDA5B" color="#B88E2F" />
//               </span>
//               |
//               <span className="text-lg">
//                 {product.reviews.length} Customer Reviews
//               </span>
//             </div>
//             <p className="text-lg text-[#B88E2F]">{product.description}</p>
//             <div className="flex items-center ">
//               <div className="flex items-center justify-center border p-2 gap-4 rounded-md w-[20%]">
//                 <Minus onClick={decreaseQuantity} />
//                 <input
//                   type="text"
//                   className="border-none text-center w-1/2  "
//                   disabled
//                   value={quantity}
//                 />
//                 <Plus onClick={increaseQuantity} />
//               </div>
//               <button
//                 className=" w-2/5  border transition-colors duration-300 hover:bg-[#B88E2F] hover:text-white ml-4 px-6 py-2 rounded-md"
//                 onClick={() => {
//                   addToCart({ product, amount: quantity });
//                   setQuantity(0);
//                 }}
//               >
//                 Add to Cart
//               </button>
//             </div>
//             <div className="text-gray-400 ">
//               <span className=" flex gap-6">
//                 <span className="w-[60px]">SKU</span> :{" "}
//                 <span>{product.sku}</span>{" "}
//               </span>
//               <span className=" flex gap-6">
//                 <span className="w-[60px]">Categories</span> :{" "}
//                 <span className="capitalize">{product.category}</span>{" "}
//               </span>
//               <span className=" flex gap-6">
//                 <span className="w-[60px]">Tags</span> :{" "}
//                 <span className="capitalize">{product.tags.join(" , ")}</span>{" "}
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="">
//           <h2 className="m-4 text-center font-semibold text-xl">Reviews</h2>
//           <div className="flex flex-wrap justify-around gap-4">
//             {product.reviews.map((review, index) => (
//               <div key={index} className="border-2 w-xl p-6 rounded-md ">
//                 <div className="flex flex-col  gap-2 ">
//                   <div className=" flex gap-2 items-center">
//                     <CircleUserRound size={32} color="#99a1af " />
//                     <div className="flex flex-col leading-tight">
//                       <span className="font-semibold">
//                         {review.reviewerName}
//                       </span>
//                       <span className="text-sm text-gray-400">
//                         {review.reviewerEmail}
//                       </span>
//                     </div>
//                   </div>
//                   <span className="flex  gap-4 items-center">
//                     <p>{review.comment}</p>
//                     <span className=" text-[#B88E2F] font-semibold flex gap-1 items-center">
//                       {review.rating.toFixed(1)}
//                       <Star fill="#FFDA5B" color="#B88E2F" />
//                     </span>
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>{" "}
//     </motion.div>
//   );
// };

// export default Modal;
// import { motion, AnimatePresence } from "framer-motion";
// import { Star } from "lucide-react";
// import ProductGallery from "./ProductGallery ";
// import { Product } from "./Products";

// export default function Modal({
//   open,
//   product,
//    onClose,
//  }: {
//    product: Product;
//    onClose: () => void;
//    open: boolean;
//  }) {
//   if (!product) return null;

//   return (
//     <AnimatePresence>
//       {open&&(
//       <motion.div
//         className="fixed inset-0 z-50 flex items-center justify-center p-4"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//       >
//         {/* Backdrop */}
//         <motion.div
//           className="absolute inset-0 bg-black/50 backdrop-blur-sm "
//           onClick={onClose}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//         />

//         {/* Modal */}
//         <motion.div
//           initial={{ scale: 0.95, y: 20 }}
//           animate={{ scale: 1, y: 0 }}
//           exit={{ scale: 0.95, y: 20 }}
//           transition={{ type: "spring", stiffness: 300, damping: 25 }}
//           className="relative w-full max-w-5xl overflow-auto rounded-2xl bg-white text-slate-900 shadow-xl dark:bg-slate-800 dark:text-slate-100"
//         >
//           {/* Header */}
//           <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-700">
//             <h2 className="text-xl font-semibold">{product.title}</h2>
//             <button
//               onClick={onClose}
//               className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
//             >
//               ✕
//             </button>
//           </div>

//           {/* Body */}
//           <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
//             {/* Images */}
//             <div className="space-y-4">
//               <ProductGallery images={product.images} />
//             </div>

//             {/* Details */}
//             <div className="space-y-4">
//               {/* Rating */}
//               <div className="flex items-center gap-1">
//                 {Array.from({ length: 5 }).map((_, i) => (
//                   <Star
//                     key={i}
//                     size={18}
//                     className={
//                       i < product.rating
//                         ? "fill-sky-400 text-sky-400 dark:fill-sky-300 dark:text-sky-300"
//                         : "text-slate-300 dark:text-slate-600"
//                     }
//                   />
//                 ))}
//               </div>

//               {/* Price */}
//               <p className="text-2xl font-bold text-sky-500 dark:text-sky-300">
//                 ${product.price}
//               </p>

//               {/* Description */}
//               <p className="text-slate-600 dark:text-slate-400">
//                 {product.description}
//               </p>

//               {/* Meta */}
//               <div className="text-sm space-y-1">
//                 <p>
//                   <span className="font-medium">SKU:</span> {product.sku}
//                 </p>
//                 <p>
//                   <span className="font-medium">Category:</span>{" "}
//                   {product.category}
//                 </p>
//                 <p>
//                   <span className="font-medium">Tags:</span>{" "}
//                   {product.tags.join(", ")}
//                 </p>
//               </div>

//               {/* Actions */}
//               <button
//                 onClick={() => onAddToCart(product)}
//                 className="mt-4 w-full rounded-lg bg-sky-400 px-5 py-2 font-medium text-white hover:bg-sky-500 dark:bg-sky-300 dark:text-slate-900 dark:hover:bg-sky-600"
//               >
//                 Add to Cart
//               </button>
//             </div>
//           </div>

//           {/* Comments */}
//           <div className="border-t border-slate-200 px-6 py-4 dark:border-slate-700">
//             <h3 className="mb-4 text-lg font-semibold">Reviews</h3>
//             <div className="space-y-4 max-h-64 overflow-y-auto">
//               {product.reviews.map((review, i) => (
//                 <div
//                   key={i}
//                   className="rounded-lg border border-slate-200 p-4 dark:border-slate-700"
//                 >
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="font-medium">{review.reviewerName}</p>
//                       <p className="text-sm text-slate-500 dark:text-slate-400">
//                         {review.reviewerEmail}
//                       </p>
//                     </div>
//                     <div className="flex gap-1">
//                       {Array.from({ length: 5 }).map((_, r) => (
//                         <Star
//                           key={r}
//                           size={18}
//                           className={
//                             r < review.rating
//                               ? "fill-sky-400 text-sky-400 dark:fill-sky-300 dark:text-sky-300"
//                               : "text-slate-300 dark:text-slate-600"
//                           }
//                         />
//                       ))}
//                     </div>
//                   </div>
//                   <p className="mt-2 text-slate-600 dark:text-slate-400">
//                     {review.comment}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </motion.div>
//       </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }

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
