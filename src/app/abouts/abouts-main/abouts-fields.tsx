"use client";

import Image from "next/image";
import { useState } from "react";

export type ArenaItem = {
    id: string;
    title: string;
    description: string;
};

type ArenaSectionProps = {
    items: ArenaItem[];
    /** مسیر تصویر سفید داخل پوشه public */
    illustration?: string;
};

export default function AboutsFields({
                                         items,
                                         illustration = "/img/arena-logo.svg",
                                     }: ArenaSectionProps) {
    // چند آیتم می‌توانند همزمان باز باشند
    const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

    const toggle = (id: string) =>
        setOpenId((current) => (current === id ? null : id));

    return (
        <section id="Arena" dir="rtl" className="scroll-mt-[100px]">
            <p className="mb-7 text-base text-[#373F47]">
                عرصه‌ها و زمینه‌های قابل پذیرش در خانه خلاق و نوآوری اشراق عبارتند از:
            </p>

            {/* در حالت RTL ستون اول سمت راست قرار می‌گیرد */}
            <div className="grid min-h-[422px] gap-6 rounded-3xl bg-[#F7F7F7] p-4 md:grid-cols-2 md:pt-7">
                <div className="hidden items-center justify-center md:flex">
                    <Image
                        src={'/img/logo-aboutss.svg'}
                        alt=""
                        width={285}
                        height={305}
                        className="h-auto w-[285px] max-w-full"
                    />
                </div>

                <ul className="flex flex-col gap-3">
                    {items.map((item) => {
                        const isOpen = openId === item.id;

                        return (
                            <li
                                key={item.id}
                                className="overflow-hidden rounded-[10px] border border-[#D3D3D3] bg-white shadow-[2px_2px_4px_rgba(193,193,193,0.3)]"
                            >
                                <h3 className="m-0">
                                    <button
                                        type="button"
                                        id={`arena-button-${item.id}`}
                                        aria-expanded={isOpen}
                                        aria-controls={`arena-panel-${item.id}`}
                                        onClick={() => toggle(item.id)}
                                        className="flex min-h-[50px] w-full items-center justify-between gap-3 px-4 text-start text-base font-medium text-[#18A1A1] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#18A1A1]"
                                    >
                                        {item.title}

                                        <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#F9D33F]">
                      <svg
                          aria-hidden="true"
                          viewBox="0 0 12 12"
                          fill="none"
                          stroke="#333"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`size-2.5 transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                          }`}
                      >
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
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
                                        <p className="m-0 px-4 pb-7 pt-2 text-justify text-sm leading-[21px] text-[#373F47]">
                                            {item.description}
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