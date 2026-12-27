"use client";

import {useEffect, useId, useRef, useState} from "react";

export interface SelectOption {
    value: string;
    label: string;
}

interface CustomSelectProps {
    id: string;
    label: string;
    options: SelectOption[];
    placeholder?: string;
    onChange?: (value: string) => void;
}

export function CustomSelect({
                                 id,
                                 label,
                                 options,
                                 placeholder = "انتخاب کنید", onChange,
                             }: CustomSelectProps) {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("");
    const [activeIndex, setActiveIndex] = useState(-1);
    const rootRef = useRef<HTMLDivElement>(null);
    const listId = useId();

    const selected = options.find((o) => o.value === value);

    // بستن با کلیک بیرون
    useEffect(() => {
        function onClickOutside(e: MouseEvent) {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
        }

        document.addEventListener("mousedown", onClickOutside);
        return () => document.removeEventListener("mousedown", onClickOutside);
    }, []);

    function select(v: string) {
        setValue(v);
        onChange?.(v);
        setOpen(false);
    }

    function onKeyDown(e: React.KeyboardEvent) {
        if (e.key === "Escape") return setOpen(false);

        if (e.key === "ArrowDown") {
            e.preventDefault();
            if (!open) return setOpen(true);
            setActiveIndex((i) => Math.min(i + 1, options.length - 1));
        }
        if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) => Math.max(i - 1, 0));
        }
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!open) return setOpen(true);
            if (activeIndex >= 0) select(options[activeIndex].value);
        }
    }

    return (
        <div ref={rootRef} className="relative flex  flex-1 flex-col w-[109px]  transition-transform duration-300  [&_label]:transition-colors [&:hover_label]:text-[#3C42A0] [&_button]:transition-all [&_button]:duration-300 [&:hover_button]:border-[#01AFBA] [&:hover_button]:shadow-[0_6px_16px_-8px_rgba(1,175,186,0.6)] ">
            <label htmlFor={id} className="mb-1 block text-[14px] font-[700]">
                {label}
            </label>

            {/* مقدار برای ارسال در فرم */}
            <input type="hidden" name={id} value={value} />

            <button
                id={id}
                type="button"
                role="combobox"
                aria-expanded={open}
                aria-controls={listId}
                aria-haspopup="listbox"
                onClick={() => setOpen((o) => !o)}
                onKeyDown={onKeyDown}
                className={`flex h-[48px] w-full items-center justify-between rounded-[16px] border bg-white px-3 text-sm outline-none transition-all duration-200
                    ${open
                    ? "border-[#3C42A0] shadow-[0_0_0_3px_rgba(60,66,160,0.12)]"
                    : "border-[#D3D3D3] hover:border-[#9EA2D6]"}`}
            >
                <span
                    className={`whitespace-nowrap line-clamp-1 ${selected ? "text-[#373F47]" : "text-[#9A9A9A]"}`}>{selected ? selected.label : placeholder}</span>

                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#707070"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    aria-hidden="true"
                >
                    <path d="M6 9l6 6 6-6"/>
                </svg>
            </button>


            <ul
                id={listId}
                role="listbox"
                className={`absolute start-0 top-full z-50 mt-2 max-h-60 w-max min-w-full max-w-[90vw] origin-top overflow-y-auto overscroll-contain rounded-xl border border-[#E4E5F2] bg-white p-1.5
        shadow-[0_12px_32px_-8px_rgba(60,66,160,0.25)] transition-all duration-200
        [scrollbar-width:thin] [scrollbar-color:#C9CBE8_transparent]
        [&::-webkit-scrollbar]:w-1.5
        [&::-webkit-scrollbar-track]:bg-transparent
        [&::-webkit-scrollbar-thumb]:rounded-full
        [&::-webkit-scrollbar-thumb]:bg-[#C9CBE8]
        hover:[&::-webkit-scrollbar-thumb]:bg-[#9EA2D6]
        ${open
                    ? "visible translate-y-0 scale-100 opacity-100"
                    : "invisible -translate-y-1 scale-95 opacity-0"}`}
            >

                <li
                    role="option"
                    aria-selected={value === ""}
                    onClick={() => select("")}
                    className="cursor-pointer rounded-lg px-3 py-2 text-sm text-[#9A9A9A] transition-colors hover:bg-[#F0F0F7] "
                >
                    {placeholder}
                </li>

                {options.map((o, i) => {
                    const isSelected = o.value === value;
                    return (
                        <li
                            key={o.value}
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => select(o.value)}
                            onMouseEnter={() => setActiveIndex(i)}
                            className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors
                                ${isSelected
                                ? "bg-[#3C42A0]/10 font-bold text-[#3C42A0]"
                                : activeIndex === i
                                    ? "bg-[#F0F0F7] text-[#373F47]"
                                    : "text-[#373F47]"}`}
                        >
                            <span>{o.label}</span>
                            {isSelected && (
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#01AFBA"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M5 12l5 5L20 7"/>
                                </svg>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}