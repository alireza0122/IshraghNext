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
    value: string;
    placeholder?: string;
    onChange?: (value: string) => void;
}

// یکسان‌سازی حروف عربی/فارسی، نیم‌فاصله و ارقام برای جستجو
function normalize(text: string) {
    return text
        .replace(/[يى]/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/[أإآ]/g, "ا")
        .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
        .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
        .replace(/[\u200c\s]+/g, "")
        .toLowerCase();
}

export function CustomSelect({
                                 id,
                                 label,
                                 options,
                                 value,
                                 placeholder = "انتخاب کنید",
                                 onChange,
                             }: CustomSelectProps) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const listId = useId();

    const selected = options.find((o) => o.value === value);
    const q = normalize(query);
    const filtered = q ? options.filter((o) => normalize(o.label).includes(q)) : options;

    // اسکرول خودکار به گزینه‌ی فعال
    useEffect(() => {
        if (!open) return;
        listRef.current
            ?.querySelector(`[data-index="${activeIndex}"]`)
            ?.scrollIntoView({block: "nearest"});
    }, [activeIndex, open]);

    function openList() {
        if (open) return;
        setQuery("");
        setActiveIndex(options.findIndex((o) => o.value === value));
        setOpen(true);
    }

    function close() {
        setOpen(false);
        setQuery("");
    }

    function select(v: string) {
        onChange?.(v);
        close();
    }

    function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.nativeEvent.isComposing) return;

        if (e.key === "Escape") return close();

        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!open) return openList();
            const step = e.key === "ArrowDown" ? 1 : -1;
            setActiveIndex((i) => Math.max(0, Math.min(i + step, filtered.length - 1)));
        }

        if (e.key === "Enter" && open) {
            e.preventDefault();
            const option = filtered[activeIndex];
            if (option) select(option.value);
        }
    }

    return (
        <div className="w-full relative flex flex-1 flex-col md:w-[120px] [&_label]:transition-colors [&:hover_label]:text-[#3C42A0]">
            <label htmlFor={id} className="md:mb-1 my-2 block text-[14px] font-[700] text-center md:text-start">
                {label}
            </label>

            {/* مقدار برای ارسال در فرم */}
            <input type="hidden" name={id} value={value} />

            <div
                className={`flex h-[48px] w-full items-center rounded-[16px] border bg-white px-3 transition-all duration-300
                    ${open
                    ? "border-[#3C42A0] shadow-[0_0_0_3px_rgba(60,66,160,0.12)]"
                    : "border-[#D3D3D3] hover:border-[#01AFBA] hover:shadow-[0_6px_16px_-8px_rgba(1,175,186,0.6)]"}`}
            >
                <input
                    ref={inputRef}
                    id={id}
                    type="text"
                    role="combobox"
                    autoComplete="off"
                    aria-autocomplete="list"
                    aria-expanded={open}
                    aria-controls={listId}
                    aria-activedescendant={open && filtered[activeIndex] ? `${listId}-${activeIndex}` : undefined}
                    value={open ? query : selected?.label ?? ""}
                    placeholder={open && selected ? selected.label : placeholder}
                    onFocus={openList}
                    onClick={openList}
                    onBlur={close}
                    onKeyDown={onKeyDown}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setActiveIndex(0);
                        setOpen(true);
                    }}
                    className="w-full min-w-0 truncate bg-transparent text-base md:text-sm text-[#373F47] outline-none placeholder:text-[#9A9A9A]"
                />

                <button
                    type="button"
                    tabIndex={-1}
                    aria-label="باز و بسته کردن لیست"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                        if (open) return close();
                        inputRef.current?.focus();
                        openList();
                    }}
                    className="shrink-0"
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#707070"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                        aria-hidden="true"
                    >
                        <path d="M6 9l6 6 6-6"/>
                    </svg>
                </button>
            </div>

            <ul
                ref={listRef}
                id={listId}
                role="listbox"
                // جلوگیری از blur شدن input هنگام کلیک روی لیست
                onMouseDown={(e) => e.preventDefault()}
                className={`absolute start-0 top-full z-50 mt-2 max-h-60 w-full md:w-max min-w-full max-w-[90vw] origin-top overflow-y-auto overscroll-contain rounded-xl border border-[#E4E5F2] bg-white p-1.5
        shadow-[0_12px_32px_-8px_rgba(60,66,160,0.25)] transition-all duration-200
        [scrollbar-width:thin] [scrollbar-color:#C9CBE8_transparent]
        ${open
                    ? "visible translate-y-0 scale-100 opacity-100"
                    : "invisible -translate-y-1 scale-95 opacity-0"}`}
            >
                {!q && (
                    <li
                        role="option"
                        aria-selected={value === ""}
                        onClick={() => select("")}
                        className="cursor-pointer rounded-lg px-3 py-2 text-sm text-[#9A9A9A] transition-colors hover:bg-[#F0F0F7]"
                    >
                        {placeholder}
                    </li>
                )}

                {filtered.map((o, i) => {
                    const isSelected = o.value === value;
                    return (
                        <li
                            key={o.value}
                            id={`${listId}-${i}`}
                            data-index={i}
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => select(o.value)}
                            onMouseEnter={() => setActiveIndex(i)}
                            className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors border-b md:border-b-0 border-b-[#c7c9d8]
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

                {filtered.length === 0 && (
                    <li role="presentation" className="px-3 py-2 text-sm text-[#9A9A9A]">
                        موردی پیدا نشد
                    </li>
                )}
            </ul>
        </div>
    );
}