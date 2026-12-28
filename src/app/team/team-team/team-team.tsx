"use client"
import React, {useState} from 'react';
import {CustomSelect, SelectOption} from "@/src/app/viwes/shared/CustomSelect";
import {usePathname, useRouter, useSearchParams} from "next/navigation";
import {TeamSkeleton} from "@/src/app/team/team-team/TeamSkeleton";
import type {Filters} from "@/src/app/team/team-team/getTeams";
import {useLoadMore} from "@/src/app/team/team-team/useLoadMore";
import {ActiveFilters} from "@/src/app/team/team-team/ActiveFilters";

type Option = {
    id: number;
    title: string;
};

type Category = Option & {
    icon_white_black: string;
};

type Activation = Option & {
    key: string;
};

type TopIdea = {
    id: number;
    title: string;
    trl: number | null;
    mrl: number | null;
    idea_type_id: number;
    idea_type: Option | null;
    activation_categories_id: number | null;
    category: Category | null;
};

type Team = {
    id: string;
    real_id: number;
    title: string;
    thump: string;
    central_id: number;
    team_type_id: number;
    is_company: number;
    ideas_count: number;
    team_cooperation: { title: string } | null;
    ceo: { id: number; name: string | null; avatar: string | null } | null;
    activation_levels: Activation[];
    top_idea: TopIdea | null;
};

type FiltersData = {
    idea_types: Option[];
    centrals: Option[];
    activation_categories: Option[];
    activation_levels: Option[];
};

type TeamTeamProps = {
    data?: Team[] | null;
    filtersData?: TeamFilters | null;
    total?: number | null;

    onFilterChange?: (filters: {
        name: string;
        category: string;
        branch: string;
        field: string;
        level: string;
    }) => void;
};

type IdeaTypeColor = {
    color: string;
    bg: string;
    dark: string;
};

const IDEA_TYPE_COLORS: Record<number, IdeaTypeColor> = {
    2: {color: '#f57f30', bg: '#fef2ea', dark: '#b85a17'},
    3: {color: '#c41321', bg: '#f9e7e8', dark: '#262a6b'},
    4: {color: '#1b8ac7', bg: '#e8f3f9', dark: '#262a6b'},
    5: {color: '#0f8b4a', bg: '#e7f3ed', dark: '#017880'},
    6: {color: '#8b0d83', bg: '#e2cbec', dark: '#017880'},
};

const DEFAULT_IDEA_COLOR: IdeaTypeColor = {
    color: '#707070',
    bg: '#EFEFEF',
    dark: '#4a4a4a',
};

const getIdeaColor = (ideaTypeId?: number): IdeaTypeColor =>
    (ideaTypeId && IDEA_TYPE_COLORS[ideaTypeId]) || DEFAULT_IDEA_COLOR;


export interface TeamFilters {
    idea_types: FilterItem[];
    centrals: FilterItem[];
    activation_categories: FilterItem[];
    activation_levels: FilterItem[];
}


export interface FilterItem {
    id: number;
    title: string;
}

interface TeamTeamProps {
    data: Team[];
    loading?: boolean;
    filtersData: TeamFilters | null;
    initialFilters: Filters;
    hasMore: boolean;
    total: number | null;
}

function TeamTeam({data, filtersData, initialFilters, hasMore: initialHasMore, total, loading}: TeamTeamProps) {



    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    //
    const [isPending, startTransition] = React.useTransition();
    const [skeletonCount, setSkeletonCount] = React.useState(12);
    const counts = React.useRef(new Map<string, number>());

    React.useEffect(() => {
        counts.current.set(searchParams.toString(), data?.length ?? 0);
    }, [searchParams, data]);
    //

    const [filters, setFilters] = React.useState({
        name: searchParams.get("name") ?? "",
        category: searchParams.get("category") ?? "",
        branch: searchParams.get("branch") ?? "",
        field: searchParams.get("field") ?? "",
        level: searchParams.get("level") ?? "",
    });

    const applyFilters = (next: typeof filters) => {
        const params = new URLSearchParams();
        Object.entries(next).forEach(([key, value]) => {
            if (value.trim()) params.set(key, value.trim());
        });
        const query = params.toString();

        setSkeletonCount(Math.max(1, counts.current.get(query) ?? data?.length ?? 3));

        startTransition(() => {
            router.push(`${pathname}?${query}`, {scroll: false});
        });
    };
    const handleSelectChange = (
        key: "category" | "branch" | "field" | "level",
        value: string
    ) => {
        const next = {...filters, [key]: value};
        setFilters(next);
        applyFilters(next);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        applyFilters(filters);
    };

// همگام‌سازی با دکمه Back/Forward
    React.useEffect(() => {
        setFilters({
            name: searchParams.get("name") ?? "",
            category: searchParams.get("category") ?? "",
            branch: searchParams.get("branch") ?? "",
            field: searchParams.get("field") ?? "",
            level: searchParams.get("level") ?? "",
        });
    }, [searchParams]);
    const titlecompani = (item: Team): string => {
        const ideaTypeId = item.top_idea?.idea_type_id;
        if (!ideaTypeId || ideaTypeId < 2 || ideaTypeId > 6) {
            return "نام مشخص نشده است";
        }

        return filtersData?.idea_types?.find(
            (idea) => idea.id === ideaTypeId
        )?.title || "نام مشخص نشده است";
    };


    const toOptions = (items: FilterItem[]): SelectOption[] =>
        items.map((i) => ({
            value: String(i.id),
            label: i.title,
        }));

    const TOTAL = 5;
    const RADIUS = 15;
    const circumference = 2 * Math.PI * RADIUS;

// مقدار بین 0 تا 5 محدود میشه
    const {items, hasMore, isLoading, error, loadMore} =
        useLoadMore(data, initialHasMore, initialFilters);
    //  پاک کردن فیلتر
    const removeFilter = (key: keyof Filters) => {
        const next = {...initialFilters, [key]: ""};
        setFilters(next);
        applyFilters(next);
    };

    const clearFilters = () => {
        const next = {name: "", category: "", branch: "", field: "", level: ""};
        setFilters(next);
        applyFilters(next);
    };
    return (
        <>
            <section className="mt-12">
                <div className="container mx-auto       ">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-14">
                        {/* Right column: title + count + description */}
                        <div className="col-span-1 lg:col-span-3">
                            <div className="flex justify-between items-center">
                                <div className="group relative  cursor-pointer text-[#3C42A0]">
                                    <h3 className="m-0 p-0 text-[24px] font-bold">تیم های مستقر</h3>
                                    <div
                                        className="absolute rounded-full right-px mt-1 h-1.5 w-[49px] bg-[#01AFBA] transition-all group-hover:w-full group-hover:rounded-2xl"/>
                                </div>

                                <button
                                    type="button"
                                    className="flex gap-1  w-fit items-center justify-center rounded-xl bg-[#F0F0F7] p-[3px_18px] text-lg text-[#707070]"
                                >
                                    <span>{total ?? items.length}</span>
                                    <span>تیم</span>
                                </button>
                            </div>


                            <p className="mt-6 text-justify text-base leading-[30px] text-[#373F47]">
                                می‌توانید همه تیم‌ها را مشاهده کنید یا براساس پارامترهای مشخص شده آن‌ها را فیلتر
                                و جستجو
                                کنید.
                            </p>
                        </div>

                        <div className="col-span-1 lg:col-span-11">
                            <form onSubmit={handleSubmit}  // onSubmit={handleSubmit}
                                  className="rounded-2xl border border-[#D3D3D3] bg-white p-5 "
                            >
                                <div className="flex items-center gap-1">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="#373F47"
                                        className="ml-2.5"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M0.833333 3.95806H3.11333C3.2922 4.61617 3.68264 5.19714 4.22444 5.61134C4.76623 6.02553 5.42927 6.24994 6.11125 6.24994C6.79323 6.24994 7.45627 6.02553 7.99806 5.61134C8.53986 5.19714 8.9303 4.61617 9.10917 3.95806H19.1667C19.3877 3.95806 19.5996 3.87026 19.7559 3.71398C19.9122 3.5577 20 3.34574 20 3.12473C20 2.90371 19.9122 2.69175 19.7559 2.53547C19.5996 2.37919 19.3877 2.29139 19.1667 2.29139H9.10917C8.9303 1.63328 8.53986 1.05232 7.99806 0.638118C7.45627 0.223921 6.79323 -0.000488281 6.11125 -0.000488281C5.42927 -0.000488281 4.76623 0.223921 4.22444 0.638118C3.68264 1.05232 3.2922 1.63328 3.11333 2.29139H0.833333C0.61232 2.29139 0.400358 2.37919 0.244078 2.53547C0.0877974 2.69175 0 2.90371 0 3.12473C0 3.34574 0.0877974 3.5577 0.244078 3.71398C0.400358 3.87026 0.61232 3.95806 0.833333 3.95806ZM6.11083 1.66639C6.39926 1.66639 6.68122 1.75192 6.92104 1.91217C7.16086 2.07241 7.34778 2.30017 7.45816 2.56665C7.56854 2.83312 7.59742 3.12635 7.54115 3.40923C7.48488 3.69212 7.34598 3.95197 7.14203 4.15592C6.93808 4.35988 6.67823 4.49877 6.39534 4.55504C6.11245 4.61131 5.81923 4.58243 5.55275 4.47205C5.28628 4.36167 5.05852 4.17476 4.89827 3.93493C4.73803 3.69511 4.6525 3.41316 4.6525 3.12473C4.65294 2.73809 4.80673 2.36741 5.08012 2.09402C5.35352 1.82062 5.72419 1.66684 6.11083 1.66639Z"/>
                                        <path
                                            d="M19.1667 9.16672H16.8867C16.7081 8.50846 16.3178 7.92728 15.7761 7.51291C15.2343 7.09854 14.5712 6.87402 13.8892 6.87402C13.2071 6.87402 12.544 7.09854 12.0023 7.51291C11.4605 7.92728 11.0702 8.50846 10.8917 9.16672H0.833333C0.61232 9.16672 0.400358 9.25452 0.244078 9.4108C0.0877974 9.56708 0 9.77904 0 10.0001C0 10.2211 0.0877974 10.433 0.244078 10.5893C0.400358 10.7456 0.61232 10.8334 0.833333 10.8334H10.8917C11.0702 11.4916 11.4605 12.0728 12.0023 12.4872C12.544 12.9016 13.2071 13.1261 13.8892 13.1261C14.5712 13.1261 15.2343 12.9016 15.7761 12.4872C16.3178 12.0728 16.7081 11.4916 16.8867 10.8334H19.1667C19.3877 10.8334 19.5996 10.7456 19.7559 10.5893C19.9122 10.433 20 10.2211 20 10.0001C20 9.77904 19.9122 9.56708 19.7559 9.4108C19.5996 9.25452 19.3877 9.16672 19.1667 9.16672ZM13.8892 11.4584C13.6007 11.4584 13.3188 11.3729 13.079 11.2126C12.8391 11.0524 12.6522 10.8246 12.5418 10.5581C12.4315 10.2917 12.4026 9.99843 12.4589 9.71555C12.5151 9.43266 12.654 9.17281 12.858 8.96885C13.0619 8.7649 13.3218 8.62601 13.6047 8.56974C13.8875 8.51347 14.1808 8.54235 14.4472 8.65273C14.7137 8.76311 14.9415 8.95002 15.1017 9.18985C15.262 9.42967 15.3475 9.71162 15.3475 10.0001C15.3471 10.3867 15.1933 10.7574 14.9199 11.0308C14.6465 11.3042 14.2758 11.4579 13.8892 11.4584Z"/>
                                        <path
                                            d="M19.1667 16.0419H9.10917C8.9303 15.3838 8.53986 14.8028 7.99806 14.3886C7.45627 13.9744 6.79323 13.75 6.11125 13.75C5.42927 13.75 4.76623 13.9744 4.22444 14.3886C3.68264 14.8028 3.2922 15.3838 3.11333 16.0419H0.833333C0.61232 16.0419 0.400358 16.1297 0.244078 16.286C0.0877974 16.4422 0 16.6542 0 16.8752C0 17.0962 0.0877974 17.3082 0.244078 17.4645C0.400358 17.6208 0.61232 17.7085 0.833333 17.7085H3.11333C3.2922 18.3667 3.68264 18.9476 4.22444 19.3618C4.76623 19.776 5.42927 20.0004 6.11125 20.0004C6.79323 20.0004 7.45627 19.776 7.99806 19.3618C8.53986 18.9476 8.9303 18.3667 9.10917 17.7085H19.1667C19.3877 17.7085 19.5996 17.6208 19.7559 17.4645C19.9122 17.3082 20 17.0962 20 16.8752C20 16.6542 19.9122 16.4422 19.7559 16.286C19.5996 16.1297 19.3877 16.0419 19.1667 16.0419ZM6.11083 18.3335C5.8224 18.3335 5.54045 18.248 5.30063 18.0878C5.0608 17.9275 4.87389 17.6998 4.76351 17.4333C4.65313 17.1668 4.62425 16.8736 4.68052 16.5907C4.73679 16.3078 4.87568 16.048 5.07964 15.844C5.28359 15.6401 5.54344 15.5012 5.82633 15.4449C6.10922 15.3886 6.40244 15.4175 6.66891 15.5279C6.93539 15.6383 7.16315 15.8252 7.32339 16.065C7.48364 16.3048 7.56917 16.5868 7.56917 16.8752C7.56851 17.2618 7.41465 17.6323 7.1413 17.9057C6.86795 18.179 6.4974 18.3329 6.11083 18.3335Z"/>
                                    </svg>
                                    <h2 className="text-base font-bold text-[#707070] ">فیلتر و جستجو</h2>
                                </div>

                                {/* Team name search */}
                                <div className="relative mt-4">
                                    <label htmlFor="name" className="mb-1 block text-sm">
                                        نام تیم
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        value={filters.name}

                                        onChange={(e) =>
                                            setFilters(prev => ({
                                                ...prev,
                                                name: e.target.value
                                            }))
                                        }
                                        placeholder="جست‌وجوی نام تیم "
                                        className="h-12 w-full rounded-xl border border-[#D3D3D3] bg-[#f0f0f7] pe-14 ps-3 text-xs outline-none transition-all duration-300 hover:border-[#01AFBA] hover:bg-white focus:border-[#3C42A0] focus:bg-white focus:ring-4 focus:ring-[#3C42A0]/10"
                                    />
                                    <button
                                        type="submit"
                                        aria-label="جستجو"
                                        className="group/search absolute bottom-1 left-1 size-10 rounded-xl bg-[#3C42A0] transition-colors duration-300 hover:bg-[#01AFBA] focus-visible:ring-2 focus-visible:ring-[#01AFBA] focus-visible:ring-offset-2 active:scale-95"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 40 40"
                                            fill="none"
                                            className="size-full"
                                            aria-hidden="true"
                                        >
                                            <path
                                                d="M29.7561 28.5773L24.782 23.6032C26.1375 21.9453 26.804 19.8299 26.6435 17.6945C26.4831 15.559 25.508 13.5669 23.92 12.1303C22.3319 10.6936 20.2525 9.92223 18.1117 9.97576C15.9709 10.0293 13.9326 10.9036 12.4183 12.4178C10.9041 13.9321 10.0298 15.9704 9.97624 18.1112C9.92272 20.252 10.6941 22.3314 12.1307 23.9195C13.5674 25.5075 15.5595 26.4826 17.6949 26.643C19.8304 26.8035 21.9458 26.137 23.6036 24.7815L28.5778 29.7557C28.735 29.9074 28.9455 29.9914 29.164 29.9895C29.3825 29.9876 29.5915 29.9 29.746 29.7455C29.9005 29.591 29.9881 29.382 29.99 29.1635C29.9919 28.945 29.9079 28.7345 29.7561 28.5773ZM18.3336 24.9998C17.0151 24.9998 15.7262 24.6088 14.6298 23.8763C13.5335 23.1437 12.679 22.1025 12.1744 20.8844C11.6699 19.6662 11.5378 18.3258 11.7951 17.0325C12.0523 15.7393 12.6872 14.5515 13.6196 13.6191C14.5519 12.6868 15.7398 12.0518 17.033 11.7946C18.3262 11.5373 19.6667 11.6694 20.8849 12.174C22.103 12.6785 23.1442 13.533 23.8768 14.6293C24.6093 15.7257 25.0003 17.0146 25.0003 18.3332C24.9983 20.1007 24.2953 21.7952 23.0455 23.045C21.7957 24.2948 20.1011 24.9978 18.3336 24.9998Z"
                                                fill="white"
                                            />
                                        </svg>
                                    </button>
                                </div>


                                <div
                                    className="mt-6  gap-3 md:grid md:grid-cols-12   md:items-end md:justify-between">
                                    {/*<SelectFieldCategory id="category" label="دسته‌بندی" options={FiltersDatapus.idea_types}/>*/}
                                    {/*<SelectFieldBranch id="branch" label="شعبه" options={FiltersDatapus.centrals}/>*/}
                                    {/*<SelectFieldActivity id="field" label="حوزه فعالیت"options={FiltersDatapus.activation_categories}/>*/}
                                    <div className=" md:col-span-9 col-span-12">
                                        <div className="flex-col md:flex-row  md:flex    gap-4">

                                            <div className="md:w-fit w-full">
                                                <CustomSelect
                                                    id="category"
                                                    label="دسته‌بندی"
                                                    value={filters.category}
                                                    options={toOptions(filtersData?.idea_types ?? [])}
                                                    onChange={(value) => handleSelectChange("category", value)}
                                                />
                                            </div>

                                            <div className="md:w-fit w-full">
                                                <CustomSelect
                                                    id="branch"
                                                    label="شعبه"
                                                    value={filters.branch}
                                                    options={toOptions(filtersData?.centrals ?? [])}
                                                    onChange={(value) => handleSelectChange("branch", value)}
                                                />
                                            </div>

                                            <div className=" md:w-fit w-full">
                                                <CustomSelect
                                                    id="field"
                                                    label="حوزه فعالیت"
                                                    value={filters.field}
                                                    options={toOptions(filtersData?.activation_categories ?? [])}
                                                    onChange={(value) => handleSelectChange("field", value)}
                                                />
                                            </div>

                                            <div className=" md:w-fit w-full">
                                                <CustomSelect
                                                    id="level"
                                                    label="سطح فعالیت"
                                                    value={filters.level}
                                                    options={toOptions(filtersData?.activation_levels ?? [])}
                                                    onChange={(value) => handleSelectChange("level", value)}
                                                />
                                            </div>

                                        </div>
                                    </div>

                                    {/*<div className="flex min-w-0 flex-1 flex-col text-center">*/}
                                    {/*    <label htmlFor="level" className="mb-1 block text-sm">*/}
                                    {/*        سطح فعالیت*/}
                                    {/*    </label>*/}
                                    {/*    <input*/}
                                    {/*        id="level"*/}
                                    {/*        name="level"*/}
                                    {/*        type="text"*/}
                                    {/*        className={`${inputBase} w-full`}*/}
                                    {/*    />*/}
                                    {/*</div>*/}
                                    <div className="col-span-3 mt-2">
                                        <div className="flex justify-end">
                                            <button
                                                type="submit"
                                                className="relative isolate h-10 w-fit shrink-0 overflow-hidden rounded-xl bg-[linear-gradient(85.33deg,#5F64B1_0%,#3C42A0_100%)] px-6 text-sm font-bold text-white transition-all duration-300 hover:shadow-[0_10px_20px_-8px_rgba(60,66,160,0.7)] motion-safe:hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#01AFBA] focus-visible:ring-offset-2 active:translate-y-0 active:scale-95 before:absolute before:inset-y-0 before:-left-1/2 before:-z-10 before:w-1/3 before:-skew-x-12 before:bg-white/25 before:transition-[left] before:duration-700 hover:before:left-[120%]"
                                            >
                                                اعمال فیلتر
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
            <div>


                <div className=" mt-15">
                    {isPending || loading ? (
                        <TeamSkeleton count={skeletonCount}/>
                    ) : (
                    <div className="grid grid-cols-12 gap-5 ">
                        {items?.map((item) => {
                            const theme = getIdeaColor(item.top_idea?.idea_type_id);
                            const value = Math.min(Math.max((item.top_idea?.idea_type_id ?? 1) - 1, 0), TOTAL);
                            const offset = circumference * (1 - value / TOTAL);
                            return (
                                <div key={item.id} className="!h-auto col-span-12  md:col-span-6 lg:col-span-4">
                                    <div
                                        className="flex border-[#D3D3D3] border-1 shadow-[2px_2px_4px_rgba(193,193,193,0.3)]  min-h-full min-w-full   gap-[14px]  rounded-[20px] bg-white p-3">

                                        <div
                                            className="flex flex-col gap-2 justify-between max-w-[34px] ">
                                            <div
                                                className="relative  h-[40px] w-[40px] rounded-full p-[2px]"
                                                style={{backgroundColor: theme.color}}
                                            >
                                                <svg viewBox="0 0 36 36" className="-rotate-90">
                                                    <circle cx="18" cy="18" r={RADIUS} fill={theme.color}
                                                            stroke="#890d17" strokeWidth="4"/>
                                                    {value > 0 && (
                                                        <circle
                                                            cx="18"
                                                            cy="18"
                                                            r={RADIUS}
                                                            fill="none"
                                                            stroke="white"
                                                            strokeWidth="4"
                                                            strokeLinecap="round"
                                                            strokeDasharray={circumference}
                                                            strokeDashoffset={offset}
                                                        />
                                                    )}
                                                </svg>
                                                <span
                                                    className="absolute inset-0 flex items-center justify-center text-[10px] font-[700] text-white">
                                                            5/<span className="text-[13px]">{value}</span>
                                                </span>
                                            </div>

                                            <div
                                                className="flex  w-full h-[100%]     items-center justify-center   rounded-[16px] "
                                                style={{backgroundColor: theme.bg}}
                                            >
                                                                <span
                                                                    className="whitespace-nowrap text-[14px] font-[700] [writing-mode:vertical-rl] rotate-180  "
                                                                    style={{color: theme.color}}
                                                                >
                                                                    {/*{item.top_idea?.idea_type?.title}*/}
                                                                    {titlecompani(item)}
                                                                </span>
                                            </div>
                                        </div>


                                        <div className="flex flex-col justify-between   relative gap-3">
                                            <div className=" flex max-[376px]:flex-col   gap-2 ">
                                                <div
                                                    className="flex   justify-between border border-[#F4F4F4]   rounded-[12px] ">
                                                    <img
                                                        src={`https://ishragh.ir/${item.thump}`}
                                                        alt={item.title}

                                                        className="h-[88px] w-[88px] object-contain xl:h-[100px] xl:w-[100px] max-[376px]:block "
                                                    />

                                                </div>


                                                <div
                                                    className="flex flex-row max-[376px]:flex-col shrink-0   items-start gap-10   order-0 max-[376px]:order-1  ">
                                                    <div
                                                        className="overflow-hidden rounded-[12px] border border-[#F4F4F4] hidden max-[376px]:hidden">

                                                        <img
                                                            src={`https://ishragh.ir/${item.ceo.avatar}`}
                                                            alt={item.ceo.name || "CEO"}
                                                            className="h-[30px] w-[30px] shrink-0 rounded-full object-cover"
                                                        />

                                                        <div className="min-[375px]:block">
                                                            <h6 className="text-[23px] text-[#707070]   ">{item.title}</h6>


                                                            {/*<div className="flex flex-wrap gap-2">*/}
                                                            {/*    {item.activation_levels.map((cat, index) => (*/}
                                                            {/*        <span*/}
                                                            {/*            key={index}*/}
                                                            {/*            className="rounded-[4px] border border-[#D9D9D9] bg-white px-2 text-[11px] text-[#707070] bg-red-700"*/}
                                                            {/*            // style={{borderBottom: `4px solid ${item.color}`}}*/}
                                                            {/*        >*/}
                                                            {/*                                {cat.key}*/}
                                                            {/*                            </span>))}*/}
                                                            {/*</div>*/}
                                                        </div>

                                                    </div>


                                                </div>

                                                <div
                                                    className="flex flex-col justify-start   gap-3  max-[376px]:flex-col min-w-0 flex-1   md:pt-3 order-1 max-[376px]:order-0">
                                                    <h3
                                                        className="text-[16px] font-[700] leading-6"
                                                        style={{color: theme.color}}
                                                    >
                                                        {item.title}
                                                    </h3>
                                                    <div
                                                        className="flex items-center min-w-[375px]:items-end gap-2 my-2 sm:my-0">
                                                        <img
                                                            src={`https://ishragh.ir/${item.ceo.avatar}`}
                                                            alt={item.title}

                                                            className="h-[30px] w-[30px] shrink-0 rounded-full object-cover"
                                                        />
                                                        <div
                                                            className="flex items-center min-w-0 gap-2 my-2 sm:my-0">


                                                            <div className="min-w-0">
                                                                <h4 className="text-[12px] text-[#707070]">
                                                                    مدیرعامل
                                                                </h4>

                                                                <div
                                                                    className="text-[14px] text-[#373F47]">
                                                                    {item.ceo.name || "نامشخص"}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>


                                                </div>


                                            </div>
                                            <div className="">
                                                <h6
                                                    className="text-[12px] text-[#707070]   ">
                                                    وضعیت تیم
                                                </h6>

                                                <div className="flex flex-wrap gap-2 mt-2">
                                                    <span
                                                        className="rounded-[4px]   bg-white px-2 text-[11px]   p-[3px_8px] rounded-[12px]"
                                                        style={{backgroundColor: theme.bg, color: theme.color}}
                                                    >
                                                                                {item.team_cooperation.title}
                                                                            </span>
                                                </div>
                                            </div>
                                        </div>


                                    </div>


                                </div>
                            )
                        })}
                    </div>


                )}
                    {!isPending && hasMore && (
                        <div className="flex flex-col items-center gap-2 mt-5">
                            <button
                                type="button"
                                onClick={loadMore}
                                disabled={isLoading}
                                className="relative isolate h-10 w-fit shrink-0 overflow-hidden rounded-xl border-1 border-[linear-gradient(85.33deg,#5F64B1_0%,#3C42A0_100%)] px-6 text-sm font-bold text-black transition-all duration-300 hover:shadow-[0_10px_20px_-8px_rgba(60,66,160,0.7)] motion-safe:hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#01AFBA] focus-visible:ring-offset-2 active:translate-y-0 active:scale-95 before:absolute before:inset-y-0 before:-left-1/2 before:-z-10 before:w-1/3 before:-skew-x-12 before:bg-white/25 before:transition-[left] before:duration-700 hover:before:left-[120%]"
                            >
                                {isLoading ? ("در حال بارگذاری...") : "نمایش بیشتر"}
                            </button>
                            {error && <p className="text-sm text-red-600">دریافت اطلاعات ناموفق بود. دوباره تلاش کنید.</p>}
                        </div>
                    )}
                </div>
                <div className=" mt-5">

                    <ActiveFilters
                        filters={initialFilters}
                        options={filtersData}
                        onRemove={removeFilter}
                        onClear={clearFilters}
                    />
                </div>

            </div>
        </>
    );
}

export default TeamTeam;
