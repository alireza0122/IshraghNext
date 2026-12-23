import React from 'react';
import ProductsBanner from "@/src/app/products/products-banner/products-banner";
import ProductsMainFeatures from "@/src/app/products/products-MainFeatures/products-MainFeatures";
import ProductsFacilities from "@/src/app/products/products-facilities/products-facilities";
import ProductsPublished from "@/src/app/products/show-published/show-published";

function products() {
    return (
        <div>
            <ProductsBanner />
            <ProductsMainFeatures />
            <ProductsFacilities />
            <ProductsPublished />


        </div>
    );
}

export default products;