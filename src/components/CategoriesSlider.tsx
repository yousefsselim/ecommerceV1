"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';
import { ICategories } from '@/interfaces/category.interface';


const swiperOptions = {

    loop: true,
    pagination: {
        clickable: true,
        renderBullet: (index:number, className:string) => {
            return `<span class="${className} !size-4 border-2 border-white "></span>`;
        },

    },
    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 40,
        },
    },



    modules: [Pagination, Autoplay],
}

export default function CategoriesSlider({


    categories,
}: {
    categories: ICategories[]
}) {


    return (
        <Swiper className='mb-20' {...swiperOptions} > 
            {categories.map((category) => (
                <SwiperSlide key={category._id}>
                    <Image
                        src={category.image}
                        alt={category.name}
                        width={270}
                        height={260}
                        loading="lazy"
                        className="w-full h-[21.5rem] object-contain mx-auto"
                    />
                    <h3 className="text-center mt-2">{category.name}</h3>
                </SwiperSlide>
            ))}
        </Swiper>
    )
}
