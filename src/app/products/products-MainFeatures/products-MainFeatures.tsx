
import Image from "next/image";

const features = [
    {
        title: "صوت و تصویر",
        icon: "/img/Group20023.svg",
        image: "/img/Group19922.png",
        description: [
            "امکان بارگذاری نامحدود فایل صوتی و تصویری",
            "امکان بارگذاری در قالب کانال‌ها و محورهای طبقه‌بندی شده",
            "امکان ثبت علاقه‌مندی، یادداشت، اشتراک‌گذاری و... روی فایل‌ها",
            "کنسول پخش حرفه‌ای برای فایل‌ها با قابلیت‌های مختلف",
        ],
        reverse: false,
    },
    {
        title: "برگزاری رویداد و وبینار",
        icon: "/img/Group20024 (1).svg",
        image: "/img/Group19923.png",
        description: [
            "امکان برگزاری نامحدود وبینار زنده",
            "امکان آرشیو و دانلود وبینارهای گذشته",
            "امکان ثبت‌نام و یادآوری رویداد پیش‌رو",
            "امکان ثبت علاقه‌مندی، اشتراک‌گذاری و... روی هر رویداد",
        ],
        reverse: true,
    },
    {
        title: "محتوای متنی و پیوست فایل‌ها",
        icon: "/img/Group120025 (1).svg",
        image: "/img/Group19924.png",
        description: [
            "امکان ساخت نامحدود پرونده ویژه (کانال) در محورهای مختلف",
            "امکان بارگذاری نامحدود محتوای متنی در هر پرونده",
            "امکان افزودن انواع فایل پیوست در پرونده‌ها",
            "امکان ثبت علاقه‌مندی، یادداشت، اشتراک‌گذاری و... روی هر پرونده",
        ],
        reverse: false,
    },
    {
        title: "محتوای مبتنی بر تقویم",
        icon: "/img/Group20026.svg",
        image: "/img/Group19925.png",
        description: [
            "امکان بارگذاری نامحدود محتوای متنی بر اساس 365 روز سال",
            "امکان بارگذاری نامحدود فیش در هر یک از محتواهای روزانه",
            "امکان افزودن انواع فایل پیوست در هر محتوا",
            "امکان ثبت علاقه‌مندی، یادداشت، اشتراک‌گذاری و... روی هر محتوا",
        ],
        reverse: true,
    },
];

export default function ProductsMainFeatures() {
    return (
        <section
            dir="rtl"
            className="container mx-auto px-4 py-12"
        >
            <div className="mx-auto max-w-7xl">

                {/* Section Title */}
                <div className="mb-16 flex justify-center">
                    <div className="group relative cursor-pointer pb-3 text-center">
                        <h2 className="text-[22px] font-bold text-[#4e4e4e] transition-colors duration-300 group-hover:text-black lg:text-[32px]">
                            بخش های اصلی
                        </h2>

                        <div className="absolute right-1/2 bottom-0 h-[6px] w-[100px] translate-x-1/2 rounded-full bg-[#ebb26c] transition-all duration-300 group-hover:w-full" />
                    </div>
                </div>

                {/* Features */}
                <div className="flex flex-col gap-20 lg:gap-24">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 ${
                                feature.reverse ? "" : ""
                            }`}
                        >
                            {/* Text */}
                            <div
                                className={`flex flex-col justify-center ${
                                    feature.reverse ? "md:order-2" : "md:order-1"
                                }`}
                            >
                                <h3 className="flex items-center gap-3 text-xl font-bold text-[#373F47] lg:text-2xl">
                                    <Image
                                        src={feature.icon}
                                        alt=""
                                        width={36}
                                        height={36}
                                        className="h-9 w-9 object-contain"
                                    />
                                    {feature.title}
                                </h3>

                                <ul className="mt-6 space-y-3 text-justify text-base leading-7 text-[#373F47]">
                                    {feature.description.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Image */}
                            <div
                                className={`flex items-center justify-center ${
                                    feature.reverse ? "md:order-1" : "md:order-2"
                                }`}
                            >
                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    width={500}
                                    height={500}
                                    className="h-auto w-full max-w-[330px] object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
