"use client";

import Image from "next/image";
import React, {useState} from "react";
import SharedBox from "@/src/app/viwes/shared/SharedBox";

export type ArenaItem = {
    id: string;
    title: string;
    body?: string;
};

type ArenaSectionProps = {
    AboutsFieldsDataPus: {
        title: string;
        intro: string;
        items: ArenaItem[];
        image: { url: string };
    };
};

export default function AboutsFields({AboutsFieldsDataPus}: ArenaSectionProps) {
    const {title, intro, items, image} = AboutsFieldsDataPus;
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex((current) => (current === index ? null : index));
    };

    return (
        <section id="Arena" dir="rtl" className="scroll-mt-[130px]">
            <SharedBox title={title}/>

            <p className="my-[27px] text-base leading-8 text-[#373F47]">{intro}</p>

            <div className="grid gap-6 rounded-[32px] bg-gradient-to-bl from-[#E6F6F6] via-[#F5FAFA] to-[#FFF8DF] p-4 md:grid-cols-2 md:gap-8 md:p-7 ">
                {/* تصویر روی یک قاب طاقی؛ در RTL سمت راست */}
                <div className="relative hidden min-h-[380px] items-end justify-center overf0low-hidden rounded-t-[999px] rounded-b-3xl   md:flex">
                    <span aria-hidden="true" className="absolute top-0 bottom-0  size-105 rounded-full bg-[#F9D33F]"/>
                    <span aria-hidden="true" className="absolute -bottom-24 size-120 rounded-full border-[28px] border-white/15"/>
                    <Image
                        src={image.url}
                        alt={title}
                        width={285}
                        height={305}
                        className="relative mb-6 h-auto w-[285px] max-w-[85%]   transition-transform duration-500 hover:-translate-y-2 motion-reduce:transition-none"
                    />
                </div>

                <ul className="flex flex-col justify-center gap-3">
                    {items.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <li
                                key={item?.id || index}
                                className={`overflow-hidden rounded-2xl bg-white transition-shadow duration-300 ${
                                    isOpen
                                        ? "shadow-[0_14px_30px_-10px_rgba(15,124,124,0.4)]"
                                        : "shadow-[0_2px_8px_rgba(15,124,124,0.08)] hover:shadow-[0_8px_20px_-8px_rgba(15,124,124,0.3)]"
                                }`}
                            >
                                <h3 className="m-0">
                                    <button
                                        type="button"
                                        id={`arena-button-${item.id}`}
                                        aria-expanded={isOpen}
                                        aria-controls={`arena-panel-${item.id}`}
                                        onClick={() => toggle(index)}
                                        className={`flex min-h-[58px] w-full items-center justify-between gap-3 px-5 py-2 text-start text-base font-bold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#F9D33F] ${
                                            isOpen
                                                ? "bg-[#0F7C7C] text-white"
                                                : "text-[#0F7C7C] hover:bg-[#F0FAFA]"
                                        }`}
                                    >
                                        {item.title}

                                        <span
                                            className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none ${
                                                isOpen ? "rotate-180 bg-[#F9D33F]" : "bg-[#FDF1BF]"
                                            }`}
                                        >
                                            <svg
                                                aria-hidden="true"
                                                viewBox="0 0 12 12"
                                                fill="none"
                                                stroke="#333"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                className="size-3"
                                            >
                                                <path d="M2.5 4.5 6 8l3.5-3.5"/>
                                            </svg>
                                        </span>
                                    </button>
                                </h3>

                                <div
                                    id={`arena-panel-${item.id}`}
                                    role="region"
                                    aria-labelledby={`arena-button-${item.id}`}
                                    className={`grid transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                                        isOpen
                                            ? "visible grid-rows-[1fr] opacity-100"
                                            : "invisible grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="m-0 px-5 pb-6 pt-4 text-justify text-sm leading-7 text-[#373F47]">
                                            {item.body}
                                        </p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}