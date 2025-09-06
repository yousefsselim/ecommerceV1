"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import slide1 from "@/assets/images/c1.jpg"
import slide2 from "@/assets/images/c2.jpg"
import slide3 from "@/assets/images/c3.jpg"
import Image from 'next/image';

const images = [
  { path: slide1.src, label: 'slide 1' },
  { path: slide2.src, label: 'slide 2' },
  { path: slide3.src, label: 'slide 3' },
]

const swiperOptions = {
  loop: true,
  pagination: {
    clickable: true,
    renderBullet: (index:number, className:string) => {
      return `<span class="${className} !size-4 border-2 border-white w-full"></span>`;
    },
  },
  autoplay: {
    delay: 2000, 
    disableOnInteraction: false, 
  },
  modules: [Pagination, Autoplay],
}

export default function MainSlider() {
  return (
    <section>
      <div className="container mx-auto mt-10">
        <Swiper {...swiperOptions}>
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-[30rem]">
                <Image
                  src={image.path}
                  alt={image.label}
                  fill
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
