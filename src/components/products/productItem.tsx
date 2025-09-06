import Image from 'next/image'
import React from 'react'
import { Button } from '../ui/button'
import StarRating from '../shared/StarRating'
import { IProduct } from '../../interfaces/product.interface';
import Link from 'next/link';



export default function ProductItem({ product }: { product: IProduct }) {

  return (
    <div>
      <picture className="relative group overflow-hidden ">
        <Link href={`/products/${product._id}`}>
          <Image
            src={product.imageCover}
            alt={product.title}
            width={270}
            height={260}
            loading="lazy"
            className="w-full border h-[21.5rem] object-contain mx-auto"
          />
        </Link>
        <Button className="w-full absolute bottom-0 translate-y-full group-hover:translate-y-0 invisible group-hover:visible transition-all duration-300">
          Add to Cart
        </Button>
      </picture>
      <Link href={`/products/${product._id}`}>
        <h3 className="text-center my-2 font-medium line-clamp-1">
          {product.title}
        </h3>
      </Link>
      <div className="border flex items-center justify-around p-2">
        <span className="font-medium text-red-500">{product.price} EGP</span>
        <div className="flex items-center gap-2">
          <StarRating rating={product.ratingsAverage} precision={0.1} size="large" />
          <span className="text-sm font-semibold text-gray-500">
            ({product.ratingsQuantity})
          </span>
        </div>
      </div>
    </div>
  );
}
