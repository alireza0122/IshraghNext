"use client";

import {useRef} from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";
import "./products-version.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// اگر اسم پلن شامل این کلمه باشد، این رنگ را می‌گیرد
const planColors = [
    ["پایه", "#215ac9"],
    ["برنز", "#c3704e"],
    ["نقره", "#9095a1"],
    ["طلا", "#e27e2c"],
];

const defaultColor = "#2155CD";

const getPlanColor = (title: string) => {
    // تبدیل «ي» عربی به «ی» فارسی، چون ممکن است وب‌سرویس عربی بفرستد
    const normalized = title?.replace(/ي/g, "ی") ?? "";
    return planColors.find(([name]) => normalized.includes(name))?.[1] ?? defaultColor;
};

const notes = [
    "برای شخصی‌سازی طراحی صفحات و دریافت نسخه‌ای اختصاصی‌تر با ما تماس بگیرید.",
    "امکان افزایش زمان پشتیبانی و افزایش فضای بارگذاری طبق قراردادی جداگانه وجود دارد.",
];

interface DataplansType {
    dataplansPus?: {
        id: number;
        title: string;
        price: number;
        features: FeatureType[];
        support: string;
        space: string;
    }[];
}

type FeatureType = {
    title: string;
    included: boolean;
};

export default function ProductsVersions({dataplansPus = []}: DataplansType) {
    const root = useRef<HTMLDivElement>(null);
    const line = useRef<HTMLDivElement>(null);

    const {contextSafe} = useGSAP(
        () => {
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
        {scope: root, dependencies: [dataplansPus.length], revertOnUpdate: true}
    );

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

            <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                {dataplansPus.map((item) => (
                    <div key={item.id} className="js-card">
                        <article className="relative rounded-3xl border-2 border-[#F4F4F4] p-2 transition-shadow hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                            <div
                                className="absolute -top-0.5 left-1/2 w-max min-w-[50%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[10px] px-3 py-[7px] text-center text-white"
                                style={{backgroundColor: getPlanColor(item.title)}}
                            >
                                <p className="m-0 text-lg">{item.title}</p>
                            </div>

                            <div className="mt-4">
                                {item.features.map((feature) => (
                                    <div key={feature.title} className="flex items-center gap-2 px-2 py-1">
                                        <Image
                                            className="h-4 w-6 shrink-0 object-contain"
                                            src={feature.included ? "/img/Group12888.svg" : "/img/Group199571.svg"}
                                            alt={feature.included ? "دارد" : "ندارد"}
                                            width={24}
                                            height={16}
                                        />
                                        <span className="text-sm">{feature.title}</span>
                                    </div>
                                ))}

                                <div className="mt-4 flex justify-between gap-4">
                                    <div className="w-full rounded-xl bg-[#F4F4F4] py-1 text-center">
                                        <span className="block text-base">
                                            {item.support}
                                            <span className="ps-2">ماه</span>
                                        </span>
                                        <p className="m-0 text-sm">پشتیبانی رایگان</p>
                                    </div>
                                    <div className="w-full rounded-xl bg-[#F4F4F4] py-1 text-center">
                                        <span className="block text-base">
                                            {item.space}
                                            <span className="ps-2">گیگابایت</span>
                                        </span>
                                        <p className="m-0 text-sm">فضای بارگذاری</p>
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center justify-center gap-4 text-[#2155CD]">
                                    <p className="m-0 text-xl font-bold xl:text-[28px]">
                                        {item.price?.toLocaleString("fa-IR") ?? "قیمت نامشخص"}
                                    </p>
                                    <Image src="/img/toman.svg" alt="تومان" width={24} height={24}/>
                                </div>

                                <div className="px-4 pb-4">
                                    <button
                                        type="button"
                                        className="w-full rounded-xl bg-[#2155CD] py-2 text-center text-lg font-bold text-white"
                                    >
                                        خرید
                                    </button>
                                </div>
                            </div>
                        </article>
                    </div>
                ))}
            </div>

            <ul className="  mt-4 p-0 pr-6">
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