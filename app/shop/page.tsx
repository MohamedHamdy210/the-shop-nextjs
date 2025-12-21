import Banner from "@/components/Banner";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/components/Products";
import Filter from "@/components/Filter";

import ShopHero from "@/components/ShopHero";
import { ShopHeroMobile } from "@/components/ShopHeroMobile";

const page = async (props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
    limit?: string;
    sortby?: string;
  }>;
}) => {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page) || 1;
  const limit = Number(searchParams?.limit) || 16;
  const sortby = searchParams?.sortby || "";
  const response = await fetch(
    `https://dummyjson.com/products/search?q=${query}&limit=${limit}&skip=${
      (currentPage - 1) * limit
    }&sortBy=${sortby}&order=asc`
  ).then((res) => res.json());
  if(response.products.length===0){
    return (
      <div className="flex flex-col justify-center items-center h-[80vh]">
        <ShopHero page="Shop" />
        <ShopHeroMobile page="Shop" />
        <Filter placeholder="Search Products..." />
        <h2 className="text-2xl font-semibold mt-10">
          No products found for &quot;{query}&quot;
        </h2>
      </div>
    );
  }
  const products = response.products;
  const totalPages = Math.ceil(response.total / limit);
  return (
    <div className="flex flex-col justify-between items-center   ">
      
      <ShopHero page="Shop" />
      <ShopHeroMobile page="Shop" />
      

      <Filter placeholder="Search Products..." />
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4   gap-6 my-6 px-10">
        {products.map((product: Product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
      <Pagination totalPages={totalPages} />
      <div className="hidden md:block w-full">
        <Banner />
      </div>
    </div>
  );
};

export default page;
