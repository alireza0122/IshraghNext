'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CountUpProps {
    value: number | string;
    duration?: number;
    offset?: number; // چند تا کمتر از عدد نهایی شروع بشه
    className?: string;
}

function CountUp({ value, duration = 0.5, offset = 50, className }: CountUpProps) {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const end = Number(String(value).replace(/,/g, '')) || 0;
        const start = Math.max(0, end - offset); // منفی نشه
        const counter = { val: start };

        el.textContent = start.toString();

        const ctx = gsap.context(() => {
            gsap.to(counter, {
                val: end,
                duration,
                ease: 'power1.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true,
                },
                onUpdate: () => {
                    el.textContent = Math.round(counter.val).toString();
                },
            });
        }, el);

        return () => ctx.revert();
    }, [value, duration, offset]);

    return (
        <span ref={ref} className={className}>
            {Number(String(value).replace(/,/g, '')) - offset > 0
                ? Number(String(value).replace(/,/g, '')) - offset
                : 0}
        </span>
    );
}

export default CountUp;