"use client";
import { useEffect, useState } from "react";

const links = [
    ["Introduction", "آشنایی با خانه خلاق"], ["Arena", "عرصه ما"], ["Services", "خدمات"],
    ["Seminary", "حوزه‌های مورد حمایت"], ["Pillars", "ارکان مرکز"], ["Contact", "ارتباط با ما"],
    ["Agencies", "نمایندگی‌ها"],
];

function AboutsSidebar() {
    const [active, setActive] = useState("Introduction");

    useEffect(() => {
        const onScroll = () => {
            const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
            const current = [...links].reverse().find(([id]) => {
                const el = document.getElementById(id);
                return el && el.getBoundingClientRect().top <= 101;
            });
            setActive(atEnd ? "Agencies" : current?.[0] ?? "Introduction");
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav className="md:sticky md:top-[20%]">
            <ul className="flex gap-5 overflow-x-auto md:block">
                {links.map(([id, label]) => (
                    <li key={id} className="shrink-0 md:my-5">
                        <a
                            href={`#${id}`}
                            className={`relative inline-block pb-1 transition-all duration-300 after:absolute  after:right-0 after:h-[0px] after:h-0.5 after:bg-[#27BDBC] after:transition-all after:duration-300 hover:-translate-x-1 hover:text-[#27BDBC] after:rounded-full after:w-[3px] ps-2 hover:after:h-full ${
                                active === id ? "font-bold text-[#27BDBC] after:h-full after:rounded-full after:w-[3px] ps-2" : "after:h-0"
                            }`}
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
export default AboutsSidebar;