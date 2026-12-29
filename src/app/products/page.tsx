import React from 'react';

import ProductsBanner from "@/src/app/products/products-banner/products-banner";
import ProductsMainFeatures from "@/src/app/products/products-MainFeatures/products-MainFeatures";
import ProductsFacilities from "@/src/app/products/products-facilities/products-facilities";
import ProductsPublished from "@/src/app/products/show-published/show-published";
import ProductsVersions from "@/src/app/products/products-version/products-version";
import ProductsQestions from "@/src/app/products/products-questions/products-questions";



async function products() {

    const res = await fetch(
        "https://ishragh.ir/v1/products/show",
        {
            headers: {
                "Accept": "application/json",
                "Accept-Language": "fa",
            },
            cache: "no-store",
        }

    );
    const data = await res.json();


    console.log(data)
    const dataFacilities =data.data.Facilities
    const dataplans =data.data.plans
   const dataquizzes =data.data.quizzes



    return (
        <div>
            <ProductsBanner/>
            <ProductsMainFeatures/>
            <ProductsFacilities dataFacilitiesPus={dataFacilities} />
            <ProductsPublished/>
            <ProductsVersions dataplansPus={dataplans}/>
            <ProductsQestions dataquizzesPus={dataquizzes}/>
        </div>
    );
}


export default products;
