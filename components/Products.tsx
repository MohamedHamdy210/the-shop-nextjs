import ProductCard from "./ProductCard";
import Link from "next/link";
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;

  reviews: {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }[];

  images: string[];
  thumbnail: string;
}

const ProductsSec = async () => {
  const response = await fetch("https://dummyjson.com/products").then((res) =>
    res.json()
  );
  const products = response.products.slice(0, 8);
  return (
    <div className="flex flex-col justify-between items-center p-3 my-6 bg-slate-50 dark:bg-slate-900 ">
      <h2 className="font-bold text-4xl">Our Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 m-6">
        {products.map((product: Product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
      <Link
        href="/"
        className=" m-8 font-semibold    border-2 bg-sky-500 dark:bg-sky-600
text-white
hover:bg-sky-600 dark:hover:bg-sky-500 w-2xs h-10 flex items-center justify-center  transition-colors rounded-md"
      >
        Show More
      </Link>
    </div>
  );
};

export default ProductsSec;
