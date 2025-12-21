// "use client";

// import { useCartStore } from "@/lib/Cartstore";
// import { Moon, ShoppingCart, Sun } from "lucide-react";
// import Link from "next/link";
// import { useState } from "react";

// export const NavBar = () => {
//   const [categoriesActive, setcategoriesActive] = useState(false);
//   const cart = useCartStore((store) => store.cartItems);
//   const theme = "light";
//   return (
//     <header className=" bg-white sticky top-0 left-0 right-0 z-10">
//       <div className="flex px-8  justify-between items-center shadow-xl">
//         <Link href="/" className="flex items-center justify-center gap-2 my-3">
//           <ShoppingCart size={40} color="#B88E2F" />
//           <h1 className="font-bold text-2xl">THE SHOP</h1>
//         </Link>
//         <div className="flex items-center justify-center gap-2">
//           <Link
//             href="/"
//             className="h-full hover:bg-gray-300 font-medium text-xl cursor-pointer rounded-md px-2 py-4 flex items-center justify-center"
//           >
//             Home
//           </Link>

//           <Link
//             href={"/shop"}
//             className="h-full hover:bg-gray-300 font-medium text-xl cursor-pointer rounded-md px-2 py-4 flex items-center justify-center"
//           >
//             Shop
//           </Link>

//           <div
//             onMouseEnter={() => {
//               setcategoriesActive(true);
//             }}
//             className="h-full hover:bg-gray-300 relative cursor-pointer rounded-md px-2 py-4 flex items-center justify-center"
//             onMouseLeave={() => {
//               setcategoriesActive(false);
//             }}
//           >
//             <div className=" font-medium text-xl ">
//               Categories{" "}
//               {categoriesActive && (
//                 <div className="absolute left-0 mt-2    bg-white shadow-lg border w-56  cursor-pointer rounded-md px-2 py-4 flex flex-col items-stretch justify-start gap-4 ">
//                   <Link
//                     className=" font-medium text-xl hover:bg-gray-300   rounded-md px-2 py-4"
//                     href="/category/mobile-accessories"
//                   >
//                     Mobile Accsessories
//                   </Link>
//                   <Link
//                     className=" font-medium text-xl hover:bg-gray-300   rounded-md px-2 py-4"
//                     href="/category/home-decoration"
//                   >
//                     Home Decoration
//                   </Link>
//                   <Link
//                     className=" font-medium text-xl hover:bg-gray-300   rounded-md px-2 py-4"
//                     href="/category/mens-shirts"
//                   >
//                     Mens Shirts
//                   </Link>
//                   <Link
//                     className=" font-medium text-xl hover:bg-gray-300   rounded-md px-2 py-4"
//                     href="/category/mens-shoes"
//                   >
//                     Mens Shoes
//                   </Link>
//                   <Link
//                     className=" font-medium text-xl hover:bg-gray-300   rounded-md px-2 py-4"
//                     href="/category/womens-bags"
//                   >
//                     Womens Bags
//                   </Link>
//                   <Link
//                     className=" font-medium text-xl hover:bg-gray-300   rounded-md px-2 py-4"
//                     href="/category/womens-dresses"
//                   >
//                     Womens Dresses
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>
//           <Link
//             href="/contact"
//             className="h-full hover:bg-gray-300 font-medium text-xl cursor-pointer rounded-md px-2 py-4 flex items-center justify-center"
//           >
//             Contact
//           </Link>
//         </div>
//         <div className="flex items-center justify-center gap-4">
//           <button
//             // size="icon"
//             onClick={() => {
//               // setTheme(theme === "light" ? "dark" : "light");
//             }}
//             className=""
//           >
//             {theme === "light" ? <Moon size={28} /> : <Sun size={28} />}
//             <span className="sr-only">Toggle theme</span>
//           </button>
//           <div className="relative">
//             <Link href="/cart">
//               <ShoppingCart size={28} />
//               <span
//                 className={` ${
//                   cart.length == 0 ? "hidden" : ""
//                 } absolute rounded-full bg-red-500 text-sm font-semibold -top-1/2 -right-2/3 w-full h-full flex justify-center items-center`}
//               >
//                 {cart.length}
//               </span>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// app/components/ui/NavBar.tsx
"use client";
import Link from "next/link";
import { ShoppingCart, Menu, Search as SearchIcon } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import MobileDrawer from "./MobileDrawer";
import SearchModal from "./SearchModal";
import CartPreview from "./CartPreview";
import { useCartStore } from "@/lib/Cartstore";
import { usePathname } from "next/navigation";

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const page = usePathname().toLowerCase();
  
  return (
    <Link
      href={href}
      className={`font-medium text-lg px-3 py-2 rounded-md 
           text-slate-900 dark:text-slate-100
  hover:bg-slate-200 dark:hover:bg-slate-700 transition ${
    page.includes(children?.toString().toLowerCase()||"")
      ? "bg-slate-200 dark:bg-slate-700 "
      : ""
  } ${
        page === "/" && children?.toString() === "Home"
          ? "bg-slate-200 dark:bg-slate-700 "
          : ""
      } `}
    >
      {children}
    </Link>
  );
}

export default function NavBar() {
  const cartCount = useCartStore((s) => s.totalItems());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartPreviewOpen, setCartPreviewOpen] = useState(false);
  const page = usePathname().toLowerCase();
  
  const categories = [
    { label: "Mobile Accessories", path: "mobile-accessories" },
    { label: "Home Decoration", path: "home-decoration" },
    { label: "Mens Shirts", path: "mens-shirts" },
    { label: "Mens Shoes", path: "mens-shoes" },
    { label: "Womens Bags", path: "womens-bags" },
    { label: "Womens Dresses", path: "womens-dresses" },
  ];

  return (
    <header
      className="sticky top-0 z-50 bg-slate-50 dark:bg-slate-900
                text-slate-900 dark:text-slate-100
                border-b border-slate-200 dark:border-slate-700"
    >
      <div className="  px-4 sm:px-6 lg:px-8">
        <div className="flex w-full h-16 items-center justify-between">
          {/* left: hamburger + logo */}
          <div className="flex items-center gap-3">
            <button
              className=" p-2 rounded-md text-slate-900 dark:text-slate-100
               lg:hidden
                      hover:bg-slate-200 dark:hover:bg-slate-700"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu />
            </button>

            <Link href="/" className="flex items-center gap-2">
              <ShoppingCart
                size={36}
                className="text-sky-500 dark:text-sky-600"
              />
              <span className="font-bold text-lg hidden sm:inline">
                THE SHOP
              </span>
            </Link>
          </div>

          {/* center: desktop nav + (compact) search icon */}
          <div className="hidden lg:flex lg:items-center lg:gap-6">
            <nav className="flex items-center gap-1">
              <NavLink href="/">Home</NavLink>
              <NavLink href="/shop">Shop</NavLink>

              <div className={`relative group  `}>
                <span
                  className={`font-medium text-lg px-3 py-2 rounded-md text-slate-900 dark:text-slate-100
  hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer ${
    page.includes("/categories") ? "bg-slate-200 dark:bg-slate-700 " : ""
  }`}
                >
                  Categories
                </span>
                <div
                  className={`absolute left-0 top-full mt-1 hidden group-hover:block bg-white dark:bg-slate-800 
           border border-gray-200 dark:border-zinc-700 
           text-slate-900 dark:text-slate-100
           rounded-md  shadow-lg w-64 p-2 z-30 
           `}
                >
                  {categories.map((c) => (
                    <Link
                      key={c.path}
                      href={`/categories/${c.path}`}
                      className="block px-3 py-2 rounded text-slate-900 dark:text-slate-100
  hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>

              <NavLink href="/contact">Contact</NavLink>
            </nav>
          </div>

          {/* right: search icon, theme, cart */}
          <div className="flex items-center gap-3">
            {/* Search Icon (opens modal) */}
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-md text-slate-900 dark:text-slate-100
  hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              <SearchIcon />
            </button>

            <ThemeToggle />

            <div className="relative">
              <button
                className="p-2 rounded-md text-slate-900 dark:text-slate-100
  hover:bg-slate-200 dark:hover:bg-slate-700"
                onClick={() => setCartPreviewOpen((s) => !s)}
                aria-expanded={cartPreviewOpen}
                aria-haspopup="true"
              >
                <ShoppingCart />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-sky-500 dark:bg-sky-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* mini cart */}
              <div className="">
                <CartPreview
                  open={cartPreviewOpen}
                  onClose={() => setCartPreviewOpen(false)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* mobile drawer & search modal (client components) */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
