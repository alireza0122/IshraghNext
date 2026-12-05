"use client";

import React, {useState} from "react";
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

const pillars: DataType[] = [
    {
        img: '/img/fanos-logo-unlable.svg',
        description:
            'در مدرسـه فنـاوری فانـوس آموزش هـای نوآورانـه در موضوعـات متعـددی از جملـه آشـنایی بـا اکوسیسـتم کارآفرینـی و نوآوری هـای فرهنگـی، یادگیـری فرآینـد تبدیـل مفهـوم ایـده بـه خلـق محصــول و خدمــت فرهنگــی، مهارت هــای کاربــردی و تجاری ســازی ایده های فرهنگــی و ... بــه فعـالان و فنـاوران فرهنگـی ارائـه می گـردد.',
        btn: 'ورود به فانوس',
        imgiconA: '/img/fanos-lable.svg',
        imgiconB: '/img/fanoos-s1.svg',
        color: '#1e9b81',
        colorbtn:"#b2b2b2",
        hrefbtn:"https://app.fanoosts.ir/",
        video:"",
    },
    {
        img: '/img/4sogh-logo-unlabel (1).svg',
        btn: 'ورود به چارسوق',
        description:
            'خانـه خلاق و نـوآوری اشـراق بـه عنـوان مبـادی رسـمی و بـا مجـوز از معاونـت علمـی و فناوری ریاسـت جمهـوری، متقاضیـان دریافـت اعتبارنامـه شـرکت خلاق را از سراسـر کشـور پذیـرش کــرده و می کوشــد بــا رشــد و شــتابدهی موسسات و شرکتهای متقاضی، شــرایطی فراهـم آورد تـا در اسـرع وقـت ایـن شـرکتها اعتبارنامـه شـرکت خلاق را دریافـت نماینـد.',
        imgiconA: '/img/4sogh-logo-label.svg',
        imgiconB: '/img/4sogh-logo-label2.svg',
        color: '#16c1d0',
        colorbtn:"#b2b2b2",
        hrefbtn:"https://ishragh.ir/foursoghs/mbadi",
        video:"https://ishragh.ir/uploads/pageSettingsThumpAttachments/1667457121-video_2022-09-29_05-04-53.mp4",
    },
    {
        img: '/img/3dal-logo-unlabel (1).svg',
        btn: 'ورود به سه دال',
        description:
            'در شــتاب دهنــده ســه دال تیم هــای دارای ایــده نوآورانــه، پذیــرش و بــرای رشــد، میزبانــی و شـتابدهی خواهنـد شـد، خدمـات علمـی، فنـی، و اعتبـاری مـورد نیـاز تیم هـا در اختیـار ایشـان قــرار داده شــده و بــه صــورت روشــمند و دقیــق تیم هــا هدایــت می شــوند تــا بتواننــد در قامـت شـرکت خـلاق و دانـش بنیـان و بـه صـورت رسـمی بـه تولیـد محصـول و ارائـه خدمـات خلاقانـه مبـادرت بورزنـد.',
        imgiconA: '/img/3dal-logo-label.svg',
        imgiconB: '/img/3dal-logo-label2.svg',
        color: '#3b459d',
        colorbtn: "rgb(109,209,216)",
        hrefbtn:"https://ishragh.ir/threedals",
        video:"https://ishragh.ir/uploads/pageSettingsThumpAttachments/HUlRFcGyqlmFcvFfbyokCBnt72e6Ifzun0NgmfxN.mp4",
    },
    {
        img: '/img/karizman-logo-unlabel.svg',
        btn: 'ورود به کاریزنگار',
        description:
            'رویدادهای دوره‌ای که به منظور تمرین و تجربه ایده‌ورزی و تیم‌سازی در موضوعات مختلف تکرار می‌شود و علاقه‌مندان به حوزه فناوری فرهنگی و صنایع نرم و خلاق می‌توانند در آنها شرکت کرده و با تمرین و تکرار فعالیت‌ها نسبت به ایده‌ورزی، تجربه بیشتری به دست بیاورند. اين رويداد، تقاطع مساله‌محوري و ايده‌مداري به شمار مي‌رود و در آن تلاش مي‌شود مساله و چالش‌هاي عرصه فرهنگ لايه‌برداري شده و به استخراج ايده‌هاي استارت‌آپي نزديك شود و از سوي ديگر با آماده‌سازي ذهن علاقه‌مندان و ايده‌ورزان، زمينه اكتشاف ايده‌هاي نوآورانه فراهم مي‌آيد تا بدين صورت ايده‌هاي استحصالي در مدار حل مساله‌ها و چالش‌هاي فرهنگي قرار بگيرند.',
        imgiconA: '/img/karizman-label.svg',
        imgiconB: '/img/karizman-logo-label.svg',
        color: '#14afb9',
        colorbtn: "#ef706a",
        hrefbtn:"https://kariznegar.ir/https://ishragh.ir/foursoghs/mbadi",
        video:"https://ishragh.ir/uploads/pageSettingsThumpAttachments/v0OiOYKzvkEjBtDY3ydm3Ef2mDiTWksXUXvvPcXA.mp4",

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
    const [active, setActive] = useState(0);
    const [showVideo, setShowVideo] = useState(false);

    const item = pillars[active];

    // ساخت آدرس کامل ویدیو از مسیر نسبی API
    const rawVideo: string | undefined = dataHomePillarspus?.video_eshragh_about;
    const videoUrl = rawVideo
        ? rawVideo.startsWith("http")
            ? rawVideo
            : `${BASE_URL}${rawVideo.replace(/^\/+/, "")}`
        : undefined;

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
                <div key={active} className=" ">
                    <div className="flex  justify-between items-center ">
                        <div className="flex gap-4 items-center sm:gap-[42px]">
                            <div
                                style={{'--c': item.color} as React.CSSProperties}
                                className="my-3 relative md:w-[120px] w-[80px]  md:h-[120px] h-[80px]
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

            {showVideo && videoUrl && (
                <div
                    className="fixed inset-0 z-[1000] flex items-center flex-col justify-center bg-black/70        "
                    onClick={() => setShowVideo(false)}
                >
                    <div className="bg-white p-4 rounded-[15px] relative ">
                        <div className="relative flex justify-center items-center mb-3 mt-2 ">
                            <h1 className="text-center font-[700]">
                                ویدیو معرفی
                            </h1>

                            <button
                                type="button"
                                onClick={() => setShowVideo(false)}
                                aria-label="بستن"
                                className="absolute left-0 flex justify-center items-center
        w-9 h-9 rounded-full bg-black/10 text-[#343b43]
        hover:text-white text-xl leading-none hover:bg-black/50"
                            >
                                ×
                            </button>
                        </div>


                        <div
                            className="relative w-full  max-w-[800px]  aspect-video bg-black rounded-[20px] overflow-hidden p-3"
                            onClick={(e) => e.stopPropagation()}
                        >


                            <video
                                key={videoUrl}
                                src={item.video}
                                controls
                                autoPlay
                                className="w-full    rounded-[15px]   "
                            />
                        </div>

                    </div>


                </div>
            )}
        </div>
    );
}

export default HomePillars;