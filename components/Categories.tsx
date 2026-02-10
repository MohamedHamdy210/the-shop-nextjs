"use client";
import React from "react";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";
const categories = [
  {
    name: "Mobile Accessories",
    image: "/phoneacc.jpg",
    link: "/categories/mobile-accessories",
  },
  {
    name: "Kitchen Accessories",
    image: "/kitchenacc.jpg",
    link: "/categories/kitchen-accessories",
  },
  {
    name: "Sports Accessories",
    image: "/sportsacc.jpg",
    link: "/categories/sports-accessories",
  },
  {
    name: "Smart Phones",
    image: "/smartphone.jpg",
    link: "/categories/smartphones",
  },
  {
    name: "Beauty Accessories",
    image: "/beauty.jpg",
    link: "/categories/beauty",
  },
];
const Categories = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  );
  return (
    <div className="mt-8 p-4 pb-8 bg-sky-200 dark:bg-sky-600 flex flex-col items-center w-full justify-around">
      <div className=" p-8 flex flex-col items-center gap-4">
        <h3 className="font-bold text-xl md:text-3xl capitalize">
          browse our categories
        </h3>
        <p className="text-slate-500 dark:text-slate-200">
          Lorem ipsum, dolor sit amet.
        </p>
      </div>
      <Carousel
        plugins={[plugin.current]}
        orientation="horizontal"
        opts={{
          align: "start",
          loop: true,
        }}
      >
        {/* 
  

        
        */}
        <CarouselContent className="">
          {categories.map((category, index) => (
            <CarouselItem
              key={index}
              className=" md:basis-1/2  lg:basis-1/3 px-2 "
            >
              <div className="relative h-full ">
                <div className="absolute w-2/3  left-1/2 -translate-x-1/2 bottom-1/4 translate-y-1/4  rounded-md bg-slate-100/60 text-black p-6 z-5 flex flex-col items-center gap-8   ">
                  <h4 className="font-semibold text-2xl text-center">
                    {category.name}{" "}
                  </h4>
                  <Link
                    href={category.link}
                    className="font-semibold  self-stretch bg-sky-500 dark:bg-sky-600
text-white
hover:bg-sky-600 dark:hover:bg-sky-500  h-10 flex items-center justify-center
rounded-md"
                  >
                    Explore
                  </Link>
                </div>
                <Image
                  src={category.image}
                  className=" h-full rounded-md object-cover "
                  height={500}
                  width={500}
                  alt={category.name}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default Categories;
