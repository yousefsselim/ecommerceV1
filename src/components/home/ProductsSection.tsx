import React from 'react'
import SectionTitle from '../shared/sectionTitle'
import { getProducts } from '../../services/products.service'
import { IProduct } from '../../interfaces/product.interface';

import { Button } from '../ui/button';
import Link from 'next/link';
import ProductItem from '../products/productItem';


export default async function ProductsSection() {
    const { data: products }: { data: IProduct[] } = await getProducts(8);
    console.log(products);

    return (
        <section className='pb-20'>
            <div className="container mx-auto">
                <SectionTitle title={"Our Products"} subtitle={"Explore Our Products"} />
               <div className=" grid drid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 gap-y-15 mb-15">
                    {
                        products &&
                        products.map((product) =>
                            <ProductItem key={product._id} product={product} />
                        )
                    }
                </div>
                <div className='flex justify-center'>
                    <Button variant={"destructive"} asChild  >
                        <Link href={'/products'}>Veiw All Product</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
