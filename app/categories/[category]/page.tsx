import Banner from "@/components/Banner";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/components/Products";
import Search from "@/components/Filter";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import React from "react";

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{
    category: string;
  }>;
  searchParams: Promise<{
    page?: string;
    limit?: string;
    sortby?: string;
  }>;
}) => {
  const { category } = await params;
  const sParams = await searchParams;
  const currentPage = Number(sParams?.page) || 1;
  const limit = Number(sParams?.limit) || 16;
  const sortby = sParams?.sortby || "name";
  const response = await fetch(
    `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${
      (currentPage - 1) * limit
    }&sortBy=${sortby}&order=asc`
  ).then((res) => res.json());
  const products = response.products;
  const totalPages = Math.ceil(response.total / limit);
  console.log(
    `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${
      (currentPage - 1) * limit
    }&sortBy=${sortby}&order=asc`
  );
  return (
    <div className="flex flex-col justify-between items-center   ">
      <div className="relative w-full">
        <div className="absolute top-1/2 left-1/2  -translate-x-1/2 -translate-y-1/2  flex flex-col gap-3 justify-center items-center">
          <ShoppingCart size={45} color="#B88E2F" />
          <h1 className="font-semibold text-5xl">Shop</h1>
          <h2 className="text-2xl">
            <span className="font-semibold items-center">Home </span> &gt; shop
          </h2>
        </div>
        <Image
          src="/shop2.jpg"
          alt=""
          width={1920}
          height={1080}
          className="w-full"
        />
      </div>

      <Search placeholder="Search Products..." />
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4   gap-6 my-6 px-10">
        {products.map((product: Product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
      <Pagination totalPages={totalPages} />
      <div className="hidden md:block">
        <Banner />
      </div>
    </div>
  );
};

export default page;
