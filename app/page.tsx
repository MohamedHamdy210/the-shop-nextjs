import React from "react";
import Hero from "@/components/Hero";
import ProductsSec from "@/components/Products";
import Categories from "@/components/Categories";

export default function Home() {
  return (
    <div className="bg-slate-50 dark:bg-slate-900" >
      <Hero />
      <ProductsSec />
      <Categories />
      
    </div>
  );
}
