"use client";
import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images }:{ images: string[] }) {
  const [selected, setSelected] = useState(images[0]);
  const [fade, setFade] = useState(false);

  const handleSelect = (img: string) => {
    setFade(true);
    setTimeout(() => {
      setSelected(img); 
      setFade(false);
    }, 700); // match CSS duration
  };

  return (
    <div className="flex gap-6">
      <div className="flex flex-col gap-3">
        {images.map((img) => (
          <Image
          width={200}
          height={200}
            key={img}
            src={img}
            alt="thumbnail"
            onClick={() => handleSelect(img)}
            className="w-16 h-16 object-cover cursor-pointer rounded-lg border"
          />
        ))}
      </div>

      <div className="flex-1">
        <Image
          width={1000}
          height={1000}
          src={selected}
          loading="eager"
          alt="product"
          className={`w-[500px] h-[400px] object-contain rounded-xl transition-opacity duration-700 ${
            fade ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>
    </div>
  );
}
