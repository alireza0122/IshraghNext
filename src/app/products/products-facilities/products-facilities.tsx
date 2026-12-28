'use client';
import type { MouseEvent } from 'react';
type DataType = {
    img: string;
    title: string;
    description: string;
};
const newsdata: DataType[] = [
    {
        img: '/img/showlogo/lOGO01.png',
        title: 'پنل مدیریتی',
        description: 'مدیریت، تعریف، بارگذاری، ویرایش، نظارت، انتشار و ... با امکان تعیین دسترسی افراد متعدد ',
    },
    {
        img: '/img/showlogo/lOGO02.png',
        title: 'صندوق پیام',
        description: 'ارسال پیام انبوه و نامه به اعضا',
    },
    {
        img: '/img/showlogo/lOGO03.png',
        title: 'اخبار',
        description: 'انتشار اخبار همراه با عکس، لینک، لایک، نظر و ...',
    },
    {
        img: '/img/showlogo/lOGO04.png',
        title: 'حساب کاربری',
        description: 'حساب کاربری با امکانات کامل و شخصی‌سازی شده',
    },
    {
        img: '/img/showlogo/lOGO05.png',
        title: 'تقویم',
        description: 'تقویم شمسی، قمری و میلادی',
    },
    {
        img: '/img/showlogo/lOGO06.png',
        title: 'بنر و اسلایدر',
        description: 'بارگذاری بنر و اسلایدر اطلاع‌رسانی یا تبلیغاتی',
    },
    {
        img: '/img/showlogo/lOGO07.png',
        title: 'جستجو',
        description: 'جستجوی پیشرفته',
    },

    {
        img: '/img/showlogo/lOGO08.png',
        title: 'درباره اپلیکیشن',
        description: 'صفحه اختصاصی معرفی شخص، سازمان، شرکت و ...',
    },

    {
        img: '/img/showlogo/lOGO09.png',
        title: 'وب اپلیکیشن',
        description: 'نمایش تمام محتوا بر روی وب،',
    },

    {
        img: '/img/showlogo/lOGO10.png',
        title: 'کیف پول',
        description: 'با قابلیت شارژ مستقیم و غیرمستقیم (کافه‌بازار) و با امکان',
    },

    {
        img: '/img/showlogo/lOGO11.png',
        title: 'نوتیفیکیشن',
        description: 'ارسال نوتیفیکیشن اطلاع‌رسانی، یادآوری و ...',
    },

    {
        img: '/img/showlogo/lOGO12.png',
        title: 'استایل و آنبوردینگ',
        description: 'طراحی صفحه اختصاصی برای شروع استفاده',
    },
];

function trackMouse(e: MouseEvent<HTMLDivElement>) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--y', `${e.clientY - rect.top}px`);
}
interface DataFacilitiesType {
    dataFacilitiesPus?: {
        title: string;
    }[];
}

export default function ProductsFacilities({ dataFacilitiesPus = [] }: DataFacilitiesType) {
    return (
        <div className="mt-5">
            {/* Section Title */}
            <div className="container mx-auto px-5">
                <div className="flex justify-center">
                    <div className="group relative cursor-pointer pb-3 font-bold text-[#4e4e4e] transition-colors duration-300 hover:text-black">
                        <h3 className="m-0 p-0 text-[22px] lg:text-[32px]">امکانات سامانه</h3>
                        <div className="absolute bottom-0 right-0 h-[6px] w-[100px] rounded-full bg-[#ebb26c] transition-all duration-500 group-hover:w-full" />
                    </div>
                </div>
            </div>

            {/* Facilities */}
            <div className="mt-8 rounded-t-[80px] bg-[#f8f8f8] px-5 pb-12 pt-16 lg:rounded-t-[250px]">
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {newsdata.map((item) => (
                        <div
                            key={item.title}
                            onMouseMove={trackMouse}
                            className="group relative overflow-hidden rounded-3xl bg-[#ececf2]  p-[2px] transition duration-500 hover:-translate-y-2 hover:shadow-[0_24px_40px_-20px_rgba(42,46,107,0.45)] motion-reduce:transform-none"
                        >
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(220px_circle_at_var(--x,50%)_var(--y,0px),#ebb26c,#2a2e6b_45%,transparent_75%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                            <div className="relative   overflow-hidden rounded-[22px] bg-white h-[270px] px-6 py-8 text-center">
                                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(260px_circle_at_var(--x,50%)_var(--y,0px),rgba(235,178,108,0.16),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                <div className="relative mx-auto size-20 [perspective:600px]">
                                    <span className="absolute -inset-2 rounded-full bg-[conic-gradient(#ebb26c,transparent_35%,#2a2e6b_70%,transparent)] opacity-0 transition-opacity duration-300 group-hover:animate-[spin_2.5s_linear_infinite] group-hover:opacity-100 motion-reduce:animate-none" />
                                    <span className="absolute -inset-1 rounded-full bg-white" />
                                    <img
                                        src={item.img}
                                        alt=""
                                        className="relative size-20 rounded-full object-cover transition-transform duration-700  motion-reduce:transform-none"
                                    />
                                </div>

                                <h3 className="relative mt-5 text-[22px] font-bold text-[#2a2e6b] transition-colors duration-300 group-hover:text-[#b9772a]">
                                    {item?.title}
                                </h3>

                                <div className="relative mx-auto mt-2 h-[3px] w-0 rounded-full bg-[#ebb26c] transition-all duration-500 group-hover:w-16" />

                                <p className="relative mx-auto mt-3 max-w-[260px] text-[16px] leading-8 text-[#555]">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
