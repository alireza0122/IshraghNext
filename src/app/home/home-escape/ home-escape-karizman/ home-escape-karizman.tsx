"use client"
import React from 'react';
import Image from "next/image";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleLeft} from "@fortawesome/free-solid-svg-icons";
import {Swiper, SwiperSlide} from "swiper/react";
import Link from "next/link";

type DataTypeKarizman = {
    poster: string;
    title: string;
    start_event_date: string;
    stop_event_date: string;
};

interface karizmanDatapustype {
    karizmanDatapus?: DataTypeKarizman[] | null;
}


function HomeEscapeKarizman({karizmanDatapus}: karizmanDatapustype) {
    // console.log(karizmanDatapus)
    return (

        <div className={'bg-[#fafafa] py-4  '}>
            <div className={'@container-normal lg:container lg:mx-auto w-full     xl:px-28'}>

                <div className="grid grid-cols-12 gap-4 lg:gap-0 xl:h-100 items-center  ">
                    <div className="col-span-12 lg:col-span-4">

                        <div className="flex flex-col">
                            <div className="flex justify-center">
                                <Image className={'w-[149px] '} src={'/img/karizman-logo-new1.svg'}
                                       alt={'karizman_logo'}
                                       width={500} height={500}/>
                            </div>

                            <h1 className={'text-[#707070] mt-[18px] text-[16px] text-center'}>
                                رویدادهایی دوره‌ای
                                <br/>
                                به منظور تمرین و تجربه ایده‌ورزی و تیم‌سازی
                            </h1>
                            <div className="mt-[18px]  group flex gap-1 justify-center cursor-pointer items-center">
                                <p className="text-[#373F47] text-[18px] font-[700]">
                                    ورود به کاریزنگار
                                </p>
                                <div>
                                    <FontAwesomeIcon
                                        icon={faAngleLeft}
                                        className="text-[16px] group-hover:mt-1 "
                                    />
                                </div>
                            </div>
                        </div>


                    </div>
                    <div className="col-span-12 lg:col-span-8 min-w-0">
                        <div
                            className="flex flex-col box-data min-w-0 bg-[linear-gradient(79.04deg,#F07168_0%,#01AFBA_100%)] ps-[10px] md:ps-[24px] lg:ps-[30px] lg:rounded-[20px] gap-6 md:gap-10 lg:gap-5 py-6">
                            <h1 className="font-[700] text-[14px] md:text-[16px] text-[#FFFFFF] pe-[10px] md:pe-0 md:mx-4 lg:mx-4">
                                رویدادهای ایده‌پردازی
                            </h1>

                            <div className="min-w-0">
                                <Swiper
                                    dir="rtl"
                                    key="rtl-swiper"

                                    spaceBetween={12}
                                    slidesPerView={1.1}
                                    breakpoints={{
                                        0: {slidesPerView: 1.1, spaceBetween: 10},
                                        480: {slidesPerView: 1.25, spaceBetween: 12},
                                        640: {slidesPerView: 1.6, spaceBetween: 12},
                                        768: {slidesPerView: 1.9, spaceBetween: 14},
                                        1024: {slidesPerView: 1.5, spaceBetween: 14},
                                        1280: {slidesPerView: 1.9, spaceBetween: 16},
                                        1536: {slidesPerView: 2.4, spaceBetween: 16},
                                    }}
                                    className="pb-10 swiper-karizma"
                                >

                                    {karizmanDatapus.map((item, index) => (

                                        <SwiperSlide key={index} className="!h-auto">
                                            {/*<Link href={item.}>*/}
                                            <div
                                                className="group bg-white rounded-[15px] p-3   w-full flex flex-col">
                                                <div className="flex gap-2 items-center">
                                                    <div
                                                        className=" translate-y-[-45px] relative isolate w-[150px] h-[150px] md:w-[110px] md:h-[110px] shrink-0 rounded-[15px] overflow-hidden bg-white flex items-center justify-center shadow-[0_0_10px_1px_#7e7a79] transition-transform duration-500 group-hover:translate-y-[-40px]">
                                                        <Image
                                                            className="absolute inset-0 z-0 w-100 h-[130px] object-cover blur-sm object-cover  pointer-events-none"
                                                            src={item.poster}
                                                            alt={item.title}
                                                            aria-hidden="true"
                                                            width={200}
                                                            height={200}
                                                        />
                                                        <Image
                                                            className="relative z-10 w-[99%] h-[60%]  object- rounded-[12px]"
                                                            src={item.poster}
                                                            alt={item.title}
                                                            width={500}
                                                            height={500}
                                                        />
                                                    </div>

                                                    <div className="flex-1 min-w-0 text-center">
                                                        <h1 className="text-[#373F47] text-[15px] md:text-[16px] font-[700] line-clamp-2">
                                                            {item.title}
                                                        </h1>
                                                    </div>
                                                </div>

                                                <div className="w-full h-px bg-[#D3D3D3] mt-3"/>

                                                <div className="mt-auto pt-3">
                                                    <div
                                                        className=" p-[1rem] rounded-[9px] bg-[#ffebee] flex   justify-between      text-[13px] md:text-[14px] font-[700] text-[#ef5350]">
                                                        <span>{item.start_event_date}</span>
                                                        <span>{item.stop_event_date}</span>
                                                    </div>


                                                </div>
                                            </div>
                                            {/*</Link>*/}

                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default HomeEscapeKarizman;