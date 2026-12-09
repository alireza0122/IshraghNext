'use client';
import React from 'react';
import Titlesection from "@/src/app/viwes/shared/titlesection";
import Image from "next/image";
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleLeft} from "@fortawesome/free-solid-svg-icons";


interface NewsItem {
    id: number;
    title: string;
    thump: string;
    date: string;
    description?: string;
    url: string;
}

interface HomeNewsProps {
    dataHomeNewspus?: NewsItem[];
}

function HomeNews({dataHomeNewspus}: HomeNewsProps) {
    return (

        <div className={'container mx-auto px-2 sm:px-4'}>
            <div className={'grid grid-cols-12 xl:px-[128px] xxl:px-[288px]    lg:mt-10 mt-5     '}>
                <div className="col-span-12">
                    <div className="flex justify-between  px-3">
                        <div className="flex justify-center w-full lg:w-fit sm:justify-start">
                            <Titlesection title={'جدیدترین اخبار'}/>
                        </div>
                        <div className="group lg:flex gap-1 justify-center cursor-pointer items-center hidden ">
                            <p className="text-[#373F47] text-[16px] font-[700]">
                                آرشیو اخبار
                            </p>
                            <div className="">
                                <FontAwesomeIcon
                                    icon={faAngleLeft}
                                    className="text-[16px] group-hover:mt-1 "
                                />
                            </div>

                        </div>
                    </div>
                </div>

                <div className="col-span-12  ">

                    <div className="">
                        <Swiper
                            dir="rtl"
                            key="rtl-swiper"
                            navigation
                            loop
                            breakpoints={{
                                0: {
                                    slidesPerView: 1.3,
                                    spaceBetween: 30
                                },
                                640: {
                                    slidesPerView: 2.5,
                                    spaceBetween: 10
                                },
                                1024: {
                                    slidesPerView: 3.5,
                                    spaceBetween: 15
                                },
                                1280: {
                                    slidesPerView: 4.5,
                                    spaceBetween: 20
                                },
                            }}
                            className="pb-10"
                        >
                            {dataHomeNewspus.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <div
                                        className="
                                        my-[10px]
    relative overflow-hidden cursor-pointer
    rounded-[20px] border border-[#D3D3D3] bg-white

hover:border-[rgba(24,161,161,0.45)]
    hover:shadow-[0_16px_36px_rgba(24,161,161,0.16)]
    before:content-['']
    before:absolute before:bottom-0   before:right-0
    before:w-0 before:h-[3px]
    before:bg-[linear-gradient(90deg,#F9D325_0%,#18A1A1_100%)]
    before:transition-all before:duration-500
    group
    hover:before:w-full
    hover:translate-y-[-8px]
  "
                                    >
                                        <Image
                                            src={item.thump}
                                            alt={item.title}
                                            width={300}
                                            height={200}
                                            className=" object-cover h-[170px] w-full rounded-t-[20px]  group-hover:scale-[1.1]"
                                        />
                                        <div className="p-3 pt-10">
                                            <p className="text-[16px] leading-8 min-h-[50px] line-clamp-2">
                                                {item.title}
                                            </p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                </div>

            </div>

        </div>


    );
}

export default HomeNews;