"use client";

import React, {useRef, useState} from "react";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";
import Image from "next/image";
import NxArt from "./Nxart";
import {useIntro} from "./IntroProvider";

gsap.registerPlugin(useGSAP);

type Props = {
    minMs?: number;
    maxMs?: number;
    onDone?: () => void;
};

const EDGE_FROM = 335;
const EDGE_RANGE = 425;
const CREEP = 0.85;
const HANDOFF = 0.5;

export default function Loading({minMs = 700, maxMs = 10000, onDone}: Props) {
    const [gone, setGone] = useState(false);
    const {startClosing, finish} = useIntro();

    const cb = useRef({startClosing, finish, onDone});
    cb.current = {startClosing, finish, onDone};

    const root = useRef<HTMLDivElement>(null);
    const halo = useRef<HTMLDivElement>(null);
    const content = useRef<HTMLDivElement>(null);
    const logo = useRef<SVGSVGElement>(null);
    const edge = useRef<SVGRectElement>(null);
    const glint = useRef<SVGRectElement>(null);
    const bar = useRef<HTMLElement>(null);
    const pct = useRef<HTMLSpanElement>(null);

    useGSAP(
        (_ctx, contextSafe) => {
            const html = document.documentElement;
            const prevOverflow = html.style.overflow;
            html.style.overflow = "hidden";

            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let dead = false;
            let proceeded = false;

            // ---------- پیشرفت ----------
            const p = {v: 0};
            const paint = () => {
                edge.current?.setAttribute("y", (EDGE_FROM - EDGE_RANGE * p.v).toFixed(1));
                if (bar.current) bar.current.style.transform = `scaleX(${p.v.toFixed(3)})`;
                if (pct.current) pct.current.textContent = Math.round(p.v * 100).toLocaleString("fa-IR") + "٪";
            };
            paint();

            // ---------- حالت اولیه ----------
            gsap.set(root.current, {clipPath: "circle(150% at 50% 44%)"});
            gsap.set(halo.current, {opacity: 0.55, scale: 0.94});

            // ---------- ورود ----------
            if (reduce) {
                gsap.from([logo.current, meter.current], {autoAlpha: 0, duration: 0.3});
            } else {
                gsap.from(content.current, {autoAlpha: 0, y: 14, duration: 0.6, ease: "power3.out"});
            }

            // ---------- انیمیشن‌های بی‌پایان ----------
            let glintTween: gsap.core.Tween | undefined;
            let haloTween: gsap.core.Tween | undefined;
            if (!reduce) {
                glintTween = gsap.fromTo(
                    glint.current,
                    {x: -150, skewX: -18},
                    {x: 420, skewX: -18, duration: 2.2, ease: "power2.inOut", repeat: -1, repeatDelay: 0.5}
                );
                haloTween = gsap.to(halo.current, {
                    opacity: 1, scale: 1.05, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1,
                });
            }

            // ---------- خروج ----------
            const exit = contextSafe!(() => {
                if (dead) return;
                glintTween?.kill();
                haloTween?.kill();
                gsap.to(glint.current, {autoAlpha: 0, duration: 0.2});

                // موقعیت لوگوی لودینگ را برای بنر ثبت می‌کنیم
                const r = logo.current?.getBoundingClientRect();
                const origin = r ? {x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width} : undefined;
                const signal = () => cb.current.startClosing(origin);

                const tl = gsap.timeline({
                    onComplete: () => {
                        html.style.overflow = prevOverflow;
                        setGone(true);
                        cb.current.finish();
                        cb.current.onDone?.();
                    },
                });

                if (reduce) {
                    tl.add(signal, 0).to(root.current, {autoAlpha: 0, duration: 0.3}, 0.2);
                    return;
                }

                tl.to(logo.current, {scale: 1.07, duration: 0.3, ease: "power2.out"})
                    .to(logo.current, {scale: 1, duration: 0.35, ease: "power2.inOut"})
                    .to(content.current, {autoAlpha: 0, scale: 0.88, y: -8, duration: 0.5, ease: "power3.in"}, "+=0.1")
                    .to(halo.current, {autoAlpha: 0, duration: 0.4}, "<")
                    .to(root.current, {clipPath: "circle(0% at 50% 44%)", duration: 0.95, ease: "expo.inOut"}, "<0.12")
                    // بنر کمی قبل از تمام شدن دایره شروع می‌کند
                    .add(signal, `>-${HANDOFF}`);
            });

            const proceed = contextSafe!(() => {
                if (dead || proceeded) return;
                proceeded = true;
                gsap.to(p, {
                    v: 1,
                    duration: reduce ? 0.2 : 0.5,
                    ease: "power2.inOut",
                    onUpdate: paint,
                    onComplete: exit,
                });
            });

            // ---------- شرط‌های پایان: حداقل زمان + لود واقعی (+ فونت‌ها) ----------
            let minDone = false;
            let loadDone = false;
            const check = () => {
                if (minDone && loadDone) proceed();
            };

            const onLoad = () => {
                const fonts = (document as any).fonts?.ready ?? Promise.resolve();
                Promise.resolve(fonts).catch(() => {
                }).then(() => {
                    loadDone = true;
                    check();
                });
            };
            if (document.readyState === "complete") onLoad();
            else window.addEventListener("load", onLoad, {once: true});

            gsap.to(p, {
                v: CREEP,
                duration: Math.max(minMs, 300) / 1000,
                ease: "power2.out",
                onUpdate: paint,
                onComplete: () => {
                    minDone = true;
                    check();
                },
            });

            const failSafe = window.setTimeout(proceed, maxMs);

            return () => {
                dead = true;
                window.clearTimeout(failSafe);
                window.removeEventListener("load", onLoad);
                html.style.overflow = prevOverflow;
            };
        },
        {scope: root, dependencies: [minMs, maxMs]}
    );

    const meter = useRef<HTMLDivElement>(null);

    // if (gone) return null;
    //     if (process.env.NODE_ENV === 'development') {
    //         return null;
    //     }

        // return (
        //     <div className="flex min-h-screen items-center justify-center">
        //         {/* کد لودینگ فعلی خودت را اینجا قرار بده */}
        //     </div>
        // );
    return (
        <div
            ref={root}
            role="status"
            aria-live="polite"
            aria-label="در حال بارگذاری نکستیم"
            dir="rtl"
            lang="fa"
            className="fixed inset-0 z-[10001] grid place-items-center overflow-hidden overscroll-none bg-[#F1F6F6]     text-[#0F1417] mt-10    "
        >
            {/* هاله: افست در wrapper تا با scale گسترده‌ی GSAP تداخل نکند */}
            <div className="pointer-events-none absolute inset-0 grid -translate-y-[6%] place-items-center">
                <div
                    ref={halo}
                    className="aspect-square w-[min(90vmin,640px)] rounded-full bg-[radial-gradient(closest-side,rgba(39,189,188,.24),transparent)] will-change-transform dark:bg-[radial-gradient(closest-side,rgba(39,189,188,.2),transparent)]"
                />
            </div>

            <div className="-translate-y-[4%]">
                <div ref={content} className="relative grid justify-items-center gap-[22px] will-change-transform">
                    <svg
                        ref={logo}
                        viewBox="0 0 265 287"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="h-auto w-[clamp(124px,34vmin,208px)] overflow-visible will-change-transform"
                    >
                        <defs>
                            <NxArt/>

                            <filter id="nx-white" colorInterpolationFilters="sRGB">
                                <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/>
                            </filter>

                            <linearGradient id="nx-edge-g" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0" stopColor="#000"/>
                                <stop offset=".05" stopColor="#fff"/>
                            </linearGradient>

                            <mask id="nx-reveal" maskUnits="userSpaceOnUse" x="-80" y="-80" width="430" height="450">
                                <rect
                                    ref={edge}
                                    x="-300"
                                    y={EDGE_FROM}
                                    width="900"
                                    height="900"
                                    fill="url(#nx-edge-g)"
                                    transform="rotate(-14 132 143)"
                                />
                            </mask>

                            <mask id="nx-shape" maskUnits="userSpaceOnUse" x="-20" y="-20" width="305" height="327">
                                <use href="#nx-art" width="265" height="287" filter="url(#nx-white)"/>
                            </mask>

                            <linearGradient id="nx-glint-g" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0" stopColor="#fff" stopOpacity="0"/>
                                <stop offset=".5" stopColor="#fff" stopOpacity=".85"/>
                                <stop offset="1" stopColor="#fff" stopOpacity="0"/>
                            </linearGradient>
                        </defs>

                        <use href="#nx-art" width="265" height="287"
                             className="opacity-[.15] grayscale dark:opacity-20"/>

                        <g mask="url(#nx-reveal)">
                            <use href="#nx-art" width="265" height="287"/>
                        </g>

                        <g mask="url(#nx-shape)">
                            <rect ref={glint} x="0" y="-10" width="90" height="310" fill="url(#nx-glint-g)"/>
                        </g>
                    </svg>

                    <Image width={500} height={400} priority className="h-auto w-auto" src="/img/title-top.svg" alt=""/>

                    <div
                        ref={meter}
                        aria-hidden="true"
                        className="flex items-center gap-3 text-sm leading-none text-[#5B666E] dark:text-[#9BA8B0]"
                    >
                        <span
                            className="block h-[3px] w-[clamp(120px,26vmin,170px)] overflow-hidden rounded-[3px] bg-[#2C343B]/15 [direction:ltr] dark:bg-white/15">
                            <i
                                ref={bar}
                                className="block h-full origin-left bg-gradient-to-r from-[#27BDBC] to-[#F9D325] will-change-transform"
                                style={{transform: "scaleX(0)"}}
                            />
                        </span>
                        <span ref={pct} className="min-w-[3ch] text-start tabular-nums">۰٪</span>
                    </div>
                </div>
            </div>
        </div>
    );

}