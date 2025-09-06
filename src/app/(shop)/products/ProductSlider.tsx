"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function ProductGallery({ images }: { images: string[] }) {
  const [activeImage, setActiveImage] = useState(images[0]);
  const [zoom, setZoom] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);

  // تحديث الإحداثيات للزووم
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setZoom({ x, y });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
      {/* العمود الكبير (الصورة الرئيسية) */}
      <div
        className="relative w-full h-[25rem] md:col-span-4 border rounded-lg overflow-hidden bg-white"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
      >
        <Image
          src={activeImage}
          alt="Main Product"
          fill
          className="object-contain transition-transform duration-200"
          style={{
            transformOrigin: `${zoom.x}% ${zoom.y}%`,
            transform: isZooming ? "scale(1.8)" : "scale(1)",
          }}
        />
      </div>

      {/* العمود بتاع الثامبنيلز */}
      <div className="md:col-span-1 flex md:flex-col gap-2">
        <Swiper
          modules={[Navigation]}
          navigation
          direction="vertical"
          spaceBetween={10}
          slidesPerView={4}
          className="h-[25rem] w-full"
        >
          {images.map((img, i) => (
            <SwiperSlide key={i}>
              <div
                onMouseEnter={() => setActiveImage(img)}
                className={`relative w-full h-20 cursor-pointer border rounded-md overflow-hidden ${
                  activeImage === img ? "border-red-500" : "border-gray-300"
                }`}
              >
                <Image src={img} alt={`Thumbnail ${i}`} fill className="object-contain" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
