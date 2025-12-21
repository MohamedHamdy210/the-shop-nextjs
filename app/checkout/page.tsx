import Checkout from "@/components/Checkout";
import React from "react";

const page = () => {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 dark:bg-slate-900">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-slate-100">
          Checkout
        </h1>

        <Checkout />
      </div>
    </main>
  );
};

export default page;
