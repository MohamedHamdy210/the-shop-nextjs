import Banner from "@/components/Banner";
import Cart from "@/components/Cart";
import ShopHero from "@/components/ShopHero";
import { ShopHeroMobile } from "@/components/ShopHeroMobile";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";

const Page = () => {
  return (
    <div className="flex flex-col">
      <ShopHero page="Shop" />
      <ShopHeroMobile page="Shop" />
      <Cart />
      <div className="hidden md:block">
        <Banner />
      </div>
    </div>
  );
};

export default Page;
