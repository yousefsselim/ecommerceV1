import React from 'react'
import { getProductDetails } from '@/services/products.service'
import { IProduct } from '@/interfaces/product.interface'

import StarRating from '@/components/shared/StarRating'
import { Button } from '../../../../components/ui/button'
import ProductSlider from '../ProductSlider'


export default async function ProductDetails({
    params: { productId },
}: {
    params: { productId: string };
}) {

    const { data: product }: { data: IProduct } = await getProductDetails(productId);

    return (
        <section className="py-20">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2">
                        <ProductSlider images={product.images}/>
                    </div>
                    <div className="lg:col-span-1">
                        <h1>{product.title}</h1>
                        <div className="border  items-center justify-around p-2">                                <div className="flex items-center gap-2">
                            <StarRating rating={product.ratingsAverage} precision={0.1} size="large" />
                            <span className="text-sm font-semibold text-gray-500">
                                ({product.ratingsQuantity})
                            </span>
                        </div>
                            <span className="font-medium text-red-500">{product.price} EGP</span>
                            <p>{product.description}</p>
                            <Button variant={'destructive'} className='w-full mt-0'>Add to cart</Button>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
