import React from 'react'
import { getProducts } from '../../../services/products.service';
import { IProduct } from '../../../interfaces/product.interface';

import ProductItem from "../../../components/products/productItem" 



export default async function productPage() {

    
    const { data: products }: { data: IProduct[] } = await getProducts(40000);
    console.log(products);
    return (
        <section className='pb-20'>
            <div className="container mx-auto">

                <div className=" grid drid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 gap-y-15 mb-15">
                    {
                        products &&
                        
                         products.map((product) =>
<ProductItem key={product._id} product={product} />
                        )
                    }
                </div>


                <div className='flex justify-center'>
                    {/* pagination */}
                </div>


            </div>

        </section>
    )
}
