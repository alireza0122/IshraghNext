"use client";

import {useRef} from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";
import "./products-version.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Version = {
    id: string;
    title: string;
    color: string;
    features: { title: string; available: boolean }[];
    support: { duration: number; unit: string; label: string };
    storage: { amount: number; unit: string; label: string };
    price: number;
    currency: string;
    button: { text: string };
};

const featureTitles = [
    "پنل مدیریتی",
    "بخش صوت و تصویر",
    "بنر و اسلایدر",
    "اسپلیش و آژورینگ",
    "تقویم",
    "اخبار",
    "بخش برگزاری رویداد و وبینار",
    "جستجو",
    "صندوق پیام",
    "کیف پول",
    "بخش محتوای متنی و پیوست فایل‌ها",
    "بخش محتوای مبتنی بر تقویم",
    "نسخه وب‌اپلیکیشن",
];

// هر نسخه، n ویژگی اول فهرست را دارد
const features = (n: number) =>
    featureTitles.map((title, i) => ({title, available: i < n}));

const plan = (
    id: string,
    title: string,
    price: number,
    color: string,
    months: number,
    gigabytes: number,
    featureCount: number
): Version => ({
    id,
    title,
    price,
    color,
    currency: "تومان",
    support: {duration: months, unit: "ماه", label: "پشتیبانی رایگان"},
    storage: {amount: gigabytes, unit: "گیگابایت", label: "فضای بارگذاری"},
    features: features(featureCount),
    button: {text: "خرید"},
});

const versions: Version[] = [
    plan("basic", "نسخه پایه", 18000000, "#215ac9", 6, 2, 4),
    plan("bronze", "برنزی", 30000000, "#c3704e", 12, 6, 6),
    plan("silver", "نسخه نقره‌ای", 42000000, "#9095a1", 12, 8, 10),
    plan("gold", "نسخه طلایی", 55000000, "#e27e2c", 12, 10, 13),
];

const notes = [
    "برای شخصی‌سازی طراحی صفحات و دریافت نسخه‌ای اختصاصی‌تر با ما تماس بگیرید.",
    "امکان افزایش زمان پشتیبانی و افزایش فضای بارگذاری طبق قراردادی جداگانه وجود دارد.",
];

interface DataplansType {
    dataplansPus?: {
        id: number;
        title: string;
        price: number;
    }[];
}

export default function ProductsVersions({  dataplansPus = []}: DataplansType) {
    const root = useRef<HTMLDivElement>(null);
    const line = useRef<HTMLDivElement>(null);

    const {contextSafe} = useGSAP(
        () => {
            // انیمیشن ورود فقط وقتی کاربر «کاهش حرکت» را فعال نکرده باشد
            gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from(".js-heading", {y: 24, autoAlpha: 0, duration: 0.6});


                gsap.utils.toArray<HTMLElement>(".js-card").forEach((card, i) => {
                    gsap.from(card, {
                        y: 60,
                        autoAlpha: 0,
                        duration: 0.7,
                        delay: (i % 4) * 0.1,
                        ease: "power3.out",
                        scrollTrigger: {trigger: card, start: "top 95%", once: true},
                    });
                });

                gsap.from(".js-note", {
                    x: 30,
                    autoAlpha: 0,
                    stagger: 0.15,
                    scrollTrigger: {trigger: ".js-notes", start: "top bottom", once: true},
                });
            });
        },
        {scope: root}
    );

    const hoverCard = contextSafe((el: HTMLElement, active: boolean) => {
        gsap.to(el, {  duration: 0.25, overwrite: "auto"});
    });

    const hoverHeading = contextSafe((active: boolean) => {
        gsap.to(line.current, {
            width: active ? "100%" : 100,
            borderRadius: active ? 16 : 0,
            duration: 0.35,
            overwrite: "auto",
        });
    });

    return (
        <div
            ref={root}
            dir="rtl"
            className="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1320px]"
        >
            <div className="js-heading mb-4 mt-12 flex justify-center">
                <div
                    className="relative cursor-pointer text-[#4e4e4e] hover:text-black"
                    onMouseEnter={() => hoverHeading(true)}
                    onMouseLeave={() => hoverHeading(false)}
                >
                    <h3 className="m-0 p-0 text-[22px] font-bold lg:text-[32px]">معرفی نسخه ها</h3>
                    <div ref={line} className="absolute right-0 h-1.5 w-[100px] bg-[#ebb26c]"/>
                </div>
            </div>

            <div className="js-cards mt-12 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
                {versions.map((item) => (
                    <div key={item.id} className="js-card">
                        <article
                            className="relative   rounded-3xl border-2 border-[#F4F4F4] p-2 transition-shadow hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
                            onMouseEnter={(e) => hoverCard(e.currentTarget, true)}
                            onMouseLeave={(e) => hoverCard(e.currentTarget, false)}
                        >
                            <div
                                className="absolute -top-0.5 left-1/2 w-max min-w-[50%] whitespace-nowrap px-3 -translate-x-1/2 -translate-y-1/2 rounded-[10px] bg-[#2155CD] py-[7px] text-center text-white"
                                style={{backgroundColor: item.color}}
                            >
                                <p className="m-0 text-lg">{item.title}</p>
                            </div>

                            <div className="mt-4">
                                {item.features.map((feature) => (
                                    <div key={feature.title} className="flex items-center gap-2 px-2 py-1">
                                        <Image
                                            className="h-4 w-6 shrink-0 object-contain"
                                            src={feature.available ? "/img/Group12888.svg" : "/img/Group199571.svg"}
                                            alt={feature.available ? "دارد" : "ندارد"}
                                            width={24}
                                            height={16}
                                        />
                                        <span className="text-sm">{feature.title}</span>
                                    </div>
                                ))}

                                <div className="mt-4 flex justify-between gap-4">
                                    {[
                                        {
                                            value: item.support.duration,
                                            unit: item.support.unit,
                                            label: item.support.label
                                        },
                                        {
                                            value: item.storage.amount,
                                            unit: item.storage.unit,
                                            label: item.storage.label
                                        },
                                    ].map((box, i) => (
                                        <div key={i} className="w-full rounded-xl bg-[#F4F4F4] py-1 text-center">
                      <span className="block text-base">
                        {box.value.toLocaleString("fa-IR")} {box.unit}
                      </span>
                                            <p className="m-0 text-sm">{box.label}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 flex items-center justify-center gap-4 text-[#2155CD]">
                                    {dataplansPus.map((plan) => (
                                        <p key={plan.title}  className="m-0 text-xl font-bold xl:text-[28px]" >
                                            {plan.price?.toLocaleString("fa-IR") ?? "قیمت نامشخص"}
                                        </p>
                                    ))}
                                    <Image src="/img/toman.svg" alt={item.currency} width={24} height={24}/>
                                </div>

                                <div className="px-4 pb-4">
                                    <button
                                        type="button"
                                        className="w-full rounded-xl bg-[#2155CD] py-2 text-center text-lg font-bold text-white"
                                    >
                                        {item.button.text}
                                    </button>
                                </div>
                            </div>
                        </article>
                    </div>
                ))}
            </div>


            <ul className="js-notes mt-4 p-0 pr-6  ">
                {notes.map((note) => (
                    <li
                        key={note}
                        className="js-note relative mt-1 ps-2 before:absolute before:-right-5 before:top-1/2 before:h-2 before:w-2 before:-translate-y-1/2 before:rounded-full before:bg-[#2155CD] before:content-['']"
                    >
                        <Link href="/products" className="text-base font-bold">
                            {note}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}