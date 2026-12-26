import React from 'react';
import Image from "next/image";

function AboutsBanner() {
    return (


        <section
            dir="rtl"
            className="mx-auto mt-12 w-full px-3 ">
            <div className="group mt-12 cursor-pointer px-3">
                <div className="relative w-fit text-[#18A1A1]">
                    <h3 className="m-0 p-0 text-[22px] font-bold leading-[1.2] min-[992px]:text-[32px]">
                        درباره ما
                    </h3>
                    <span
                        className="absolute right-px h-1.5 w-[49px] bg-[#F9D325] group-hover:w-full group-hover:rounded-2xl"/>
                </div>
            </div>
            <div className="flex justify-center">
                <Image
                    src="/img/about-all.png"
                    alt="about-all"
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="h-auto w-full"
                />
            </div>
        </section>
    );
}

export default AboutsBanner;