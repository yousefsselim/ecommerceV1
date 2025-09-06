

import { Suspense } from "react";
import CategoriesSection from "../components/home/CategoriesSection";
import MainSlider from "../components/home/MainSlider";
import ProductsSection from "../components/home/ProductsSection";
import { GridSkelton } from "../components/shared/GridSkelton";




export default function Home() {

  
  return (
<> 

<MainSlider />
<Suspense fallback={<GridSkelton />}>
<CategoriesSection />
</Suspense>
<ProductsSection />

</>
   
  );
}