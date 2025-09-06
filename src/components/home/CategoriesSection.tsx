import React from 'react'
import { getCategories } from '../../services/categories.service';
import { ICategories } from '../../interfaces/category.interface';
import CategoriesSlider from '../CategoriesSlider';

import { Separator } from "@/components/ui/separator"
import SectionTitle from '../shared/sectionTitle';


export default async function CategoriesSection() {
  const { data: categories }: { data: ICategories[] } = await getCategories();

  return (
    <section className="p-40 mx-auto ">
      
      <div className="container mx-auto ">
        <SectionTitle title={"Catergories"} subtitle={"Browse By Category"}/>
        <CategoriesSlider categories={categories} />
        <Separator />
      </div>
    </section>
  )
}
