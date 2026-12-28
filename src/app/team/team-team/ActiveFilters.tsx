"use client";

import type {Filters} from "./getTeams";

type Item = { id: number; title: string };

interface ActiveFiltersProps {
    filters: Filters;
    options?: {
        idea_types?: Item[];
        centrals?: Item[];
        activation_categories?: Item[];
        activation_levels?: Item[];
    } | null;
    onRemove: (key: keyof Filters) => void;
    onClear: () => void;
}

export function ActiveFilters({filters, options, onRemove, onClear}: ActiveFiltersProps) {
    const titleOf = (items: Item[] | undefined, value: string) =>
        items?.find((i) => String(i.id) === value)?.title ?? value;

    const chips: { key: keyof Filters; label: string; text: string }[] = [
        {key: "name", label: "نام تیم", text: filters.name},
        {key: "category", label: "دسته‌بندی", text: titleOf(options?.idea_types, filters.category)},
        {key: "branch", label: "شعبه", text: titleOf(options?.centrals, filters.branch)},
        {key: "field", label: "حوزه فعالیت", text: titleOf(options?.activation_categories, filters.field)},
        {key: "level", label: "سطح فعالیت", text: titleOf(options?.activation_levels, filters.level)},
    ];

    const active = chips.filter((chip) => filters[chip.key].trim());
    if (active.length === 0) return null;

    return (
        <div className="mb-5 flex w-full items-center gap-3 rounded-2xl   border-[#E4E5F2] bg-white py-2 pe-2 ps-3 shadow-[0_8px_24px_-16px_rgba(60,66,160,0.45)]">
            {/* چیپ‌ها در یک خط می‌مانند و در صورت زیاد بودن، افقی اسکرول می‌شوند */}
            <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {active.map((chip) => (
                    <button
                        key={chip.key}
                        type="button"
                        onClick={() => onRemove(chip.key)}
                        aria-label={`حذف فیلتر ${chip.label}: ${chip.text}`}
                        className="group flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#3C42A0]/15 bg-[#3C42A0]/5 pe-1.5 ps-4 text-[13px] outline-none transition-all duration-200 hover:border-[#c41321]/40 hover:bg-[#f9e7e8] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3C42A0] active:scale-95"
                    >
                        <span className="text-[#707070]">{chip.label}</span>
                        <span className="max-w-40 truncate font-bold text-[#3C42A0] transition-colors group-hover:text-[#c41321]">
                            {chip.text}
                        </span>

                        {/* جای × ثابت است تا با هاور چیزی جابه‌جا نشود */}
                        <span
                            aria-hidden="true"
                            className="flex size-6 items-center justify-center rounded-full bg-white text-[#707070] transition-all duration-200 group-hover:rotate-90 group-hover:bg-[#c41321] group-hover:text-white group-focus-visible:!opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                <path d="M6 6l12 12M18 6L6 18"/>
                            </svg>
                        </span>
                    </button>
                ))}
            </div>

            {active.length > 1 && (
                <button
                    type="button"
                    onClick={onClear}
                    aria-label="حذف همه فیلترها"
                    className="flex h-10 shrink-0 items-center gap-2 rounded-xl border border-[#c41321]/25 px-3 text-[13px] font-bold text-[#c41321] outline-none transition-all duration-200 hover:border-[#c41321] hover:bg-[#c41321] hover:text-white hover:shadow-[0_8px_16px_-8px_rgba(196,19,33,0.7)] focus-visible:ring-2 focus-visible:ring-[#c41321] focus-visible:ring-offset-2 active:scale-95"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>
                    </svg>
                    <span className="hidden sm:inline">حذف فیلتر ها</span>
                </button>
            )}
        </div>
    );
}