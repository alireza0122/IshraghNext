"use client";

import React, { useMemo,  useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleLeft} from "@fortawesome/free-solid-svg-icons";
import TitleSection from "@/src/app/viwes/shared/titlesection";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://ishragh.ir/";

type DataType = {
    img: string;
    btn: string;
    color: string;
    imgiconA: string;
    imgiconB: string;
    description: string;
    colorbtn: string;
    video: string;
    hrefbtn: string;
};

const toVideoUrl = (raw?: string) => {
    if (!raw) return "";
    if (raw.startsWith("http")) return raw;
    return `${BASE_URL}${raw.replace(/^\/+/, "")}`;
};

const buildPillars = (d: any = {}): DataType[] => [
    {
        img: '/img/fanos-logo-unlable.svg',
        description: d.slider_fanos_description ?? "",
        btn: 'ورود به فانوس',
        imgiconA: '/img/fanos-lable.svg',
        imgiconB: '/img/fanoos-s1.svg',
        color: '#1e9b81',
        colorbtn: "#b2b2b2",
        hrefbtn: "https://app.fanoosts.ir/",
        video: toVideoUrl(d.video_fanoos_about),
    },
    {
        img: '/img/4sogh-logo-unlabel (1).svg',
        description: d.slider_4sogh_description ?? "",
        btn: 'ورود به چارسوق',
        imgiconA: '/img/4sogh-logo-label.svg',
        imgiconB: '/img/4sogh-logo-label2.svg',
        color: '#16c1d0',
        colorbtn: "#b2b2b2",
        hrefbtn: "https://ishragh.ir/foursoghs/mbadi",
        video: toVideoUrl(d.video_4sogh_about),
    },
    {
        img: '/img/3dal-logo-unlabel (1).svg',
        description: d.slider_3dal_description ?? "",
        btn: 'ورود به سه دال',
        imgiconA: '/img/3dal-logo-label.svg',
        imgiconB: '/img/3dal-logo-label2.svg',
        color: '#3b459d',
        colorbtn: "rgb(109,209,216)",
        hrefbtn: "https://ishragh.ir/threedals",
        video: toVideoUrl(d.video_3dal_about),
    },
    {
        img: '/img/karizman-logo-unlabel.svg',
        description: d.slider_karizman_description ?? "",
        btn: 'ورود به کاریزنگار',
        imgiconA: '/img/karizman-label.svg',
        imgiconB: '/img/karizman-logo-label.svg',
        color: '#14afb9',
        colorbtn: "#ef706a",
        hrefbtn: "https://kariznegar.ir/",
        video: toVideoUrl(d.video_karizman_about),
    },
];

const RINGS = [
    {
        size: 57,
        duration: 20,
        direction: 1,
        logos: [
            {src: '/img/4sogh-logo.svg', alt: 'چارسوق', angle: 180, index: 1},
            {src: '/img/3dal-logo.svg', alt: 'سه‌دال', angle: 20, index: 2},
        ],
    },
    {
        size: 86,
        duration: 20,
        direction: -1,
        logos: [
            {src: '/img/kariz-logo.svg', alt: 'کاریزنگار', angle: 165, index: 3},
            {src: '/img/fanoos-logo.svg', alt: 'فانوس', angle: 350, index: 0},
        ],
    },
];

function HomePillars({dataHomePillarspus}: any) {
    console.log(dataHomePillarspus)
    const pillars = useMemo(() => buildPillars(dataHomePillarspus), [dataHomePillarspus]);
    const [active, setActive] = useState(0);
    const [showVideo, setShowVideo] = useState(false);

    const item = pillars[active];



    const goNext = () => {
        setShowVideo(false);
        setActive((p) => (p + 1) % pillars.length);
    };
    const goPrev = () => {
        setShowVideo(false);
        setActive((p) => (p - 1 + pillars.length) % pillars.length);
    };

    return (
        <div
            className={'grid grid-cols-12 px-6 mt-4 md:px-10 xl:px-[clamp(50px,calc(64.84vw-780px),288px)] lg:mt-20  items-center  overflow-hidden '}>
            <div className="col-span-12 lg:my-10 my-5">
                <div className="flex justify-center  ">
                    <TitleSection title="ارکان 4 گانه اشراق"/>
                </div>
            </div>

            <div className="col-span-12 lg:col-span-6 order-1 lg:order-0">
                <div key={active} className="pillar-fade"   >
                    <div className="flex  justify-between items-center ">
                        <div className="flex gap-4 items-center sm:gap-[42px]">
                            <div
                                style={{'--c': item.color} as React.CSSProperties}
                                className="pillar-box my-3 relative md:w-[120px] w-[80px] md:h-[120px] h-[80px]
        before:content-[''] before:absolute before:top-0 before:right-[-9.5px] cursor-pointer
        before:h-full before:w-[100%] z-0 before:bg-[var(--c)]
        before:rounded-[20px] before:rotate-6"
                            >
                                <Image
                                    className="relative z-10 bg-white p-4 rounded-[20px]  md:w-[120px] w-[80px]  md:h-[120px] h-[80px] shadow-[-2px_4px_30px_rgba(193,193,193,0.3)]"
                                    src={item.img}
                                    alt={item.btn}
                                    width={65}
                                    height={65}
                                />
                            </div>
                            <div className="flex flex-col gap-[10px] cursor-pointer">
                                <Image src={item.imgiconA} alt={item.btn} width={100} height={100}/>
                                <Image className="w-[125px]" src={item.imgiconB} alt={item.btn} width={100}
                                       height={100}/>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center gap-2">
                            <button
                                type="button"
                                onClick={goPrev}
                                aria-label="قبلی"
                                className="w-[38px] h-[38px] rounded-full border border-[#D3D3D3] flex justify-center items-center cursor-pointer hover:bg-[#f3f3f3] transition"
                            >
                                <FontAwesomeIcon icon={faAngleLeft} className="text-[17px] text-[#343b43] rotate-90"/>
                            </button>
                            <button
                                type="button"
                                onClick={goNext}
                                aria-label="بعدی"
                                className="w-[38px] h-[38px] rounded-full border border-[#D3D3D3] flex justify-center items-center cursor-pointer hover:bg-[#f3f3f3] transition"
                            >
                                <FontAwesomeIcon icon={faAngleLeft}
                                                 className="text-[17px] text-[#343b43] rotate-[-90deg]"/>
                            </button>
                        </div>
                    </div>

                    <div className="min-h-[280px] ">
                        <div
                            className="relative border border-[#D3D3D3]  transition-all  rounded-[20px] mb-6 lg:mt-[49px] mt-[24px]">
                            <p className="   overflow-y-auto p-5 pb-10 text-justify text-sm leading-7 text-[#343b43] sm:text-base">
                                {item.description}
                            </p>
                            <div className="flex justify-center gap-4 w-1/1">
                                <Link
                                    href={item.hrefbtn}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{background: item.color}}
                                    className="  bottom-0    translate-y-1/2 flex items-center justify-center text-white w-[184px] min-h-[48px] rounded-[15px] text-[18px] font-[700] cursor-pointer"
                                >
                                    {item.btn}
                                </Link>

                                {item.video  && (
                                    <button
                                        type="button"
                                        onClick={() => setShowVideo(true)}

                                        className="text-[#373f47]  bottom-0 border-1 bg-white
                                         border-[#D3D3D3] flex gap-4 items-center   px-1     translate-y-1/2   w-[184px] min-h-[48px] rounded-[15px] text-[18px] font-[700] cursor-pointer"
                                    >
                                        <div

                                         style={{background: item.colorbtn}}
                                            className="bg-[]  w-[39px] h-[39px] rounded-[15px] flex justify-center items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="16"
                                                 viewBox="0 0 15 18" fill="none">
                                                <path
                                                    d="M13.369 5.97677L6.2155 0.731271C5.65677 0.322135 4.99566 0.0757051 4.30545 0.0192981C3.61524 -0.037109 2.92289 0.0987095 2.30514 0.411699C1.6874 0.724688 1.16838 1.20262 0.805636 1.79253C0.442887 2.38243 0.250571 3.06126 0.250005 3.75377V14.25C0.248927 14.9432 0.440238 15.6231 0.802641 16.214C1.16505 16.8049 1.68432 17.2837 2.30267 17.597C2.92102 17.9103 3.61419 18.0458 4.30501 17.9885C4.99583 17.9312 5.6572 17.6834 6.2155 17.2725L13.369 12.027C13.8437 11.6787 14.2296 11.2235 14.4957 10.6982C14.7617 10.173 14.9003 9.59253 14.9003 9.00377C14.9003 8.41501 14.7617 7.83452 14.4957 7.30929C14.2296 6.78406 13.8437 6.32886 13.369 5.98052V5.97677Z"
                                                    fill="black"></path>
                                            </svg>
                                        </div>

                                        مشاهده ویدیو
                                    </button>
                                )}

                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <div className="col-span-12 lg:col-span-6 order-0 lg:order-1 ">
                <style>{`
        @keyframes orbit-spin { to { transform: rotate(360deg); } }
        .orbit-ring, .orbit-logo { animation-name: orbit-spin; animation-timing-function: linear; animation-iteration-count: infinite; }
    `}</style>

                <div
                    className="relative mx-auto flex aspect-square w-full max-w-[350px] items-center justify-center sm:max-w-[600px] lg:max-w-[560px]">
                    {RINGS.map((r, i) => (
                        <div
                            key={i}
                            className="orbit-ring pointer-events-none absolute rounded-full border border-[#CCC]"
                            style={{
                                width: `${r.size}%`,
                                height: `${r.size}%`,
                                animationDuration: `${r.duration}s`,
                                animationDirection: r.direction === 1 ? "normal" : "reverse",
                            }}
                        >
                            {r.logos.map((logo, j) => {
                                const rad = (logo.angle * Math.PI) / 180;
                                const x = 50 + 50 * Math.cos(rad);
                                const y = 50 + 50 * Math.sin(rad);
                                return (
                                    <div
                                        key={j}
                                        className="pointer-events-auto absolute h-[52px] w-[52px]  -translate-x-1/2 -translate-y-1/2 sm:h-[62px] sm:w-[62px] lg:h-[75px] lg:w-[75px]"
                                        style={{left: `${x}%`, top: `${y}%`}}
                                    >
                                        <div
                                            className={`orbit-logo z-[250] flex  h-[50px] w-[50px] md:h-[75px] md:w-[75px] cursor-pointer items-center justify-center rounded-full border-2 bg-white shadow-sm transition-colors ${
                                                logo.index === active
                                                    ? "border-dashed border-[#1e9b81]"
                                                    : "border-[#E6E6E6]"
                                            }`}
                                            style={{
                                                animationDuration: `${r.duration}s`,
                                                animationDirection: r.direction === 1 ? "reverse" : "normal",
                                            }}
                                            onClick={() => {
                                                setShowVideo(false);
                                                setActive(logo.index);
                                            }}
                                        >
                                            <Image
                                                src={logo.src}
                                                alt={logo.alt}
                                                width={45}
                                                height={45}
                                                className="z-[250] h-[40px] w-[40px] md:h-[60px] md:w-[60px] object-contain p-[3px]  "
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ))}

                    <div
                        className="relative z-10 flex items-center justify-center rounded-full border border-[#ddd] bg-white p-4 shadow-[0_0_50px_10.79px_rgba(249,211,37,0.2)] sm:p-6 lg:p-10">
                        <Image
                            className="relative h-[50px] w-[50px] object-contain sm:h-[65px] sm:w-[65px] lg:h-[110px] lg:w-[110px]"
                            src="/img/mid-circle-logo.svg"
                            alt="mid logo"
                            width={100}
                            height={100}
                        />
                    </div>
                </div>
            </div>

            {showVideo && item.video && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="ویدیو معرفی"
                    onClick={() => setShowVideo(false)}
                    style={{'--c': item.color, '--c2': item.colorbtn} as React.CSSProperties}
                    className="animate-modal-fade fixed inset-0 z-[100000] flex items-center justify-center overflow-hidden
                   bg-[radial-gradient(circle_at_30%_20%,color-mix(in_srgb,var(--c)_40%,transparent),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(249,211,37,0.28),transparent_50%),rgba(15,23,32,0.88)]
                   backdrop-blur-md p-4 sm:p-8"
                >
                    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                        <svg className="animate-spin-slow absolute -left-32 -top-32 h-[420px] w-[420px] opacity-30"
                             viewBox="0 0 200 200" fill="none">
                            <circle cx="100" cy="100" r="90" stroke="var(--c)" strokeWidth="1.5" strokeDasharray="4 8"/>
                            <circle cx="100" cy="100" r="68" stroke="#F9D325" strokeWidth="1" strokeDasharray="2 10"/>
                            <circle cx="100" cy="10" r="5" fill="var(--c)"/>
                            <circle cx="168" cy="100" r="4" fill="#F9D325"/>
                        </svg>

                        <svg className="animate-spin-slow absolute -bottom-40 -right-40 h-[520px] w-[520px] opacity-25 [animation-direction:reverse]"
                             viewBox="0 0 200 200" fill="none">
                            <circle cx="100" cy="100" r="90" stroke="#F9D325" strokeWidth="1.5" strokeDasharray="6 10"/>
                            <circle cx="100" cy="100" r="60" stroke="var(--c)" strokeWidth="1" strokeDasharray="3 9"/>
                            <circle cx="190" cy="100" r="5" fill="#F9D325"/>
                            <circle cx="40" cy="160" r="4" fill="var(--c)"/>
                        </svg>

                        <svg className="animate-float-slow absolute right-[8%] top-[12%] hidden h-24 w-24 opacity-60 md:block"
                             viewBox="0 0 100 100" fill="none">
                            <path d="M10 90 L10 50 L40 50 L40 20 L80 20" stroke="var(--c)" strokeWidth="2" strokeLinecap="round"/>
                            <circle cx="80" cy="20" r="6" stroke="var(--c)" strokeWidth="2" fill="#0f1720"/>
                            <circle cx="10" cy="90" r="4" fill="var(--c)"/>
                        </svg>
                        <svg className="animate-float-slow absolute bottom-[10%] left-[7%] hidden h-24 w-24 opacity-60 [animation-delay:1.5s] md:block"
                             viewBox="0 0 100 100" fill="none">
                            <path d="M90 10 L90 50 L60 50 L60 80 L20 80" stroke="#F9D325" strokeWidth="2" strokeLinecap="round"/>
                            <circle cx="20" cy="80" r="6" stroke="#F9D325" strokeWidth="2" fill="#0f1720"/>
                            <circle cx="90" cy="10" r="4" fill="#F9D325"/>
                        </svg>
                    </div>

                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="animate-modal-pop relative w-full max-w-[860px]"
                    >
                        <div className="absolute -inset-3 rounded-[32px] bg-[linear-gradient(135deg,var(--c),#F9D325)] opacity-40 blur-2xl"
                             aria-hidden="true"/>

                        <div className="relative rounded-[28px] bg-[linear-gradient(135deg,var(--c)_0%,#F9D325_100%)] p-[3px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
                            <div className="relative overflow-hidden rounded-[25px] bg-[#0f1720]">

                                <div className="relative flex items-center justify-between gap-3 border-b border-white/10
                                    bg-[linear-gradient(90deg,color-mix(in_srgb,var(--c)_25%,transparent),rgba(249,211,37,0.12))] px-4 py-3 sm:px-6">
                                    <div className="flex items-center gap-3">
                                        <span className="relative flex h-12 w-12 items-center justify-center">
                                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[var(--c)] opacity-50"/>
                                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white">
                                    <Image
                                        src={item.img}
                                        alt={item.btn}
                                        width={32}
                                        height={32}
                                        className="h-8 w-8 object-contain"
                                    />
                                </span>
                            </span>

                                        <div className="leading-tight">
                                            <p className="text-[15px] font-[800] text-white sm:text-[17px]">ویدیو معرفی</p>
                                            <p className="text-[11px] text-white/60 sm:text-[12px]">
                                                {item.btn.replace('ورود به ', '')} | ارکان اشراق
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setShowVideo(false)}
                                        aria-label="بستن"
                                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full
                                       border border-white/20 bg-white/10 text-white backdrop-blur
                                       transition-all duration-300 hover:rotate-90 hover:border-[#F9D325] hover:bg-[#F9D325] hover:text-[#0f1720]"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                        </svg>
                                    </button>
                                </div>

                                <div className="relative bg-black p-2 sm:p-3">
                                    <span className="pointer-events-none absolute left-1 top-1 h-6 w-6 rounded-tl-lg border-l-2 border-t-2 border-[var(--c)] sm:left-2 sm:top-2"/>
                                    <span className="pointer-events-none absolute right-1 top-1 h-6 w-6 rounded-tr-lg border-r-2 border-t-2 border-[#F9D325] sm:right-2 sm:top-2"/>
                                    <span className="pointer-events-none absolute bottom-1 left-1 h-6 w-6 rounded-bl-lg border-b-2 border-l-2 border-[#F9D325] sm:bottom-2 sm:left-2"/>
                                    <span className="pointer-events-none absolute bottom-1 right-1 h-6 w-6 rounded-br-lg border-b-2 border-r-2 border-[var(--c)] sm:bottom-2 sm:right-2"/>

                                    <video
                                        key={item.video}
                                        src={item.video}
                                        controls
                                        autoPlay
                                        playsInline
                                        className="aspect-video max-h-[70vh] w-full rounded-[14px] bg-black object-contain"
                                    />
                                </div>

                                <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 sm:px-6">
                                    <div className="flex items-center gap-2">
                                        {pillars.map((p, i) => (
                                            <span
                                                key={i}
                                                style={{background: i === active ? p.color : 'rgba(255,255,255,0.25)'}}
                                                className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6' : 'w-2'}`}
                                            />
                                        ))}
                                    </div>
                                    <p className="hidden text-[12px] text-white/50 sm:block">
                                        برای بستن، کلید <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white/80">Esc</kbd> را بزنید
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default HomePillars;