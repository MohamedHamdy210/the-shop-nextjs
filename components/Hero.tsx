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
const images = [
  "/slider1.jpg",
  "/slider2.jpg",
  "/slider3.jpg",
  "/slider4.jpg",
  "/slider5.jpg",
  "/slider5.jpg",
];
const Hero = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );
  return (
    <div className=" max-h-[700px]  overflow-hidden relative ">
      <Carousel
        plugins={[plugin.current]}
        orientation="horizontal"
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent className="">
          {images.map((img, i) => (
            <CarouselItem key={i} className=" ">
              <Image
                src={img}
                className="w-full  "
                width={1000}
                height={500}
                alt=""
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div
        className=" hidden absolute w-xl right-10 top-1/4 rounded-md bg-slate-50
                   dark:bg-slate-900 md:flex flex-col  gap-4 p-10 z-5 "
      >
        <span className="font-semibold text-lg">New Arrival</span>
        <h2 className=" text-5xl text-slate-900 dark:text-sky-600 font-bold">
          Discover Our New Collection
        </h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
          tempora veniam temporibus aperiam, eum quibusdam excepturi unde.
          Dolorum similique quo error quaerat, praesentium quibusdam rem in
          quasi exercitationem vel quidem.
        </p>
        <Link
          href="/"
          className="font-semibold bg-sky-500 dark:bg-sky-600
text-white
hover:bg-sky-600 dark:hover:bg-sky-500 w-2xs h-10 flex items-center justify-center rounded-md"
        >
          Buy Now
        </Link>
      </div>
    </div>
  );
};

export default Hero;
