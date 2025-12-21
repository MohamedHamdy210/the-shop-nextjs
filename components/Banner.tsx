import Image from "next/image";
import React from "react";
const banners = [
  {
    src: "/trophy.svg",
    title: "High Quality",
    subtitle: "Crafted from top materials",
  },
  {
    src: "/warranty.svg",
    title: "Warranty Protection",
    subtitle: "Over 2 years",
  },
  { src: "/free.svg", title: "Free Shipping", subtitle: "Order over 150 $" },
  {
    src: "/customer.svg",
    title: "24 / 7 Support",
    subtitle: "Dedicated support",
  },
];
const Banner = () => {
  return (
    <div className="bg-sky-400 dark:bg-sky-600 p-1 py-6 flex w-full items-center justify-evenly  shadow mt-5 ">
      {banners.map((banner, index) => (
        <div key={index} className="flex items-center gap-4">
          <Image src={banner.src} alt="" width={100} height={100} />
          <div className="flex flex-col">
            <h3 className="text-xl font-bold">{banner.title}</h3>
            <span className=" text-slate-600 dark:text-slate-400 font-semibold">
              {banner.subtitle}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Banner;
