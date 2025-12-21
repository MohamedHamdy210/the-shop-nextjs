"use client";

import { ShoppingCart } from "lucide-react";

export function ShopHeroMobile({page}:{page: string}) {
  return (
    <div className="md:hidden flex items-center justify-between rounded-xl bg-white px-4 py-6 shadow-sm dark:bg-slate-800 w-full m-2">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          {page}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Home &gt; {page}
        </p>
      </div>

      <ShoppingCart size={36} className="text-sky-400" />
    </div>
  );
}
