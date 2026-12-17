import React, {Suspense} from 'react';
import Titlesection from "@/src/app/viwes/shared/titlesection";
import HomeEscapeFanos, {FanosRow, RowType} from "@/src/app/home/home-escape/home-escape-fanos/home-escape-fanos";
import HomeEscapeKarizman from "@/src/app/home/home-escape/home-escape-karizman/home-escape-karizman";
import HomeEscapeDal from "@/src/app/home/home-escape/home-escape-dal/home-escape-dal";
import HomeEscapeSogh from "@/src/app/home/home-escape/home-escape-sogh/home-escape-sogh";
import {SOGH_TABS, SoghTabType, SoghItem, SoghRows} from "@/src/app/home/home-escape/home-escape-sogh/sogh-tabs";

const API = "https://ishragh.ir/v1/homepage";
const BASE = `${API}/fanos`;
const BASE_SOGH = `${API}/foursogh`;

const COMMON_HEADERS = {
    Accept: "application/json",
    "Accept-Language": "fa",
};

/* ===================== Fanos ===================== */

async function fetchRow(rowType?: string): Promise<FanosRow | null> {
    const params = new URLSearchParams({page: "1", limit: "10"});
    if (rowType) params.set("row_type", rowType);

    try {
        const res = await fetch(`${BASE}?${params.toString()}`, {
            headers: COMMON_HEADERS,
            cache: "no-store",
        });

        if (!res.ok) return null;

        const json = await res.json();
        return json.data ?? null;
    } catch {
        return null;
    }
}

async function FanosSection() {
    const [nimkat, aeen, rozngar] = await Promise.all([
        fetchRow(),
        fetchRow("aeen"),
        fetchRow("rozngar"),
    ]);

    const rows: Partial<Record<RowType, FanosRow | null>> = {
        nimkat,
        aeen,
        rozngar,
    };

    return <HomeEscapeFanos rows={rows}/>;
}

function FanosSkeleton() {
    return (
        <div className="bg-[#fafafa] py-8 ">
            <div className="container mx-auto px-10 xl:px-28">
                <div className="grid grid-cols-12 gap-4 animate-pulse items-center">
                    <div className="col-span-12 lg:col-span-4 flex flex-col items-center gap-4">
                        <div className="flex flex-col gap-10 justify-center items-center">
                            <div className="w-[90px] h-[90px] rounded-[15px] bg-gray-200"/>
                            <div className="w-40 h-8 rounded bg-gray-200"/>
                            <div className="w-32 h-5 rounded bg-gray-200"/>

                            <div className="flex gap-4 mt-4">
                                {[1, 2, 3].map((item) => (
                                    <div
                                        key={item}
                                        className="w-[60px] h-[60px] rounded-[15px] bg-gray-200"
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 lg:col-span-8 rounded-[20px] bg-gray-200 p-6">
                        <div className="flex justify-between">
                            <div className="w-40 h-5 rounded bg-gray-300 mb-8"/>
                            <div className="w-20 h-5 rounded-[20px] p-3 bg-gray-300 mb-8"/>
                        </div>

                        <div className="flex gap-3 overflow-hidden">
                            {[1, 2, 3, 4].map((item) => (
                                <div
                                    key={item}
                                    className="min-w-[220px] h-[289px] rounded-[20px] bg-gray-300 p-3"
                                >
                                    <div className="h-[150px] rounded-xl bg-gray-400"/>
                                    <div className="mt-5 h-4 w-3/5 rounded bg-gray-400"/>
                                    <div className="mt-3 h-3 w-1/2 rounded bg-gray-400"/>
                                    <div className="mt-3 h-3 w-1/3 rounded bg-gray-400"/>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

async function fetchSoghRow(rowType: SoghTabType): Promise<SoghItem[]> {
    const params = new URLSearchParams({page: "1", limit: "10"});
    if (rowType !== SOGH_TABS[0]) params.set("row_type", rowType);

    try {
        const res = await fetch(`${BASE_SOGH}?${params.toString()}`, {
            headers: COMMON_HEADERS,
            cache: "no-store",
        });

        if (!res.ok) return [];

        const json = await res.json();
        return Array.isArray(json?.data?.items) ? json.data.items : [];
    } catch {
        return [];
    }
}


async function SoghSection() {
    const results = await Promise.all(SOGH_TABS.map((t) => fetchSoghRow(t)));

    const rows = Object.fromEntries(
        SOGH_TABS.map((t, i) => [t, results[i]])
    ) as SoghRows;

    return <HomeEscapeSogh rows={rows}/>;
}

function SoghSkeleton() {
    return (
        <div className="bg-[#fafafa] py-8 ">
            <div className="container mx-auto px-10 xl:px-28">
                <div className="grid grid-cols-12 gap-4 animate-pulse items-center">
                    <div className="col-span-12 lg:col-span-4 flex flex-col items-center gap-4">
                        <div className="flex flex-col gap-10 justify-center items-center">
                            <div className="w-[90px] h-[90px] rounded-[15px] bg-gray-200"/>
                            <div className="w-40 h-8 rounded bg-gray-200"/>
                            <div className="w-32 h-5 rounded bg-gray-200"/>

                            <div className="flex gap-4 mt-4">
                                {[1, 2, 3].map((item) => (
                                    <div
                                        key={item}
                                        className="w-[60px] h-[60px] rounded-[15px] bg-gray-200"
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 lg:col-span-8 rounded-[20px] bg-gray-200 p-6">
                        <div className="flex justify-between">
                            <div className="w-40 h-5 rounded bg-gray-300 mb-8"/>
                            <div className="w-20 h-5 rounded-[20px] p-3 bg-gray-300 mb-8"/>
                        </div>

                        <div className="flex gap-3 overflow-hidden">
                            {[1, 2, 3, 4].map((item) => (
                                <div
                                    key={item}
                                    className="min-w-[220px] h-[289px] rounded-[20px] bg-gray-300 p-3"
                                >
                                    <div className="h-[150px] rounded-xl bg-gray-400"/>
                                    <div className="mt-5 h-4 w-3/5 rounded bg-gray-400"/>
                                    <div className="mt-3 h-3 w-1/2 rounded bg-gray-400"/>
                                    <div className="mt-3 h-3 w-1/3 rounded bg-gray-400"/>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}

/* ===================== Page ===================== */
async function fetchItems(url: string): Promise<any[]> {
    try {
        const res = await fetch(url, {headers: COMMON_HEADERS, cache: "no-store"});
        if (!res.ok) return [];
        const json = await res.json();
        return Array.isArray(json?.data?.items) ? json.data.items : [];
    } catch {
        return [];
    }
}

async function KarizmanSection() {
    const data = await fetchItems(`${API}/karizman?page=1&limit=10`);
    return <HomeEscapeKarizman karizmanDatapus={data}/>;
}

async function DalSection() {
    const data = await fetchItems(`${API}/teams`);
    return <HomeEscapeDal DalDatapus={data}/>;
}

function HomeEscape() {

    return (
        <div className="mt-20">
            <div className="flex justify-center">
                <Titlesection title="گریزی به ارکان اشراق"/>
            </div>

            <section>
                <div className="flex flex-col gap-10 md:gap-8 w-full">
                    <div className="relative w-full min-w-0">
                        <Suspense fallback={<FanosSkeleton/>}>
                            <FanosSection/>
                        </Suspense>
                    </div>

                    <div className="relative w-full min-w-0">
                        <Suspense fallback={<SoghSkeleton/>}>
                            <KarizmanSection/>
                        </Suspense>
                    </div>

                    <Suspense fallback={<SoghSkeleton/>}>
                        <DalSection/>
                    </Suspense>
                    <div className="relative w-full min-w-0">
                        <Suspense fallback={<SoghSkeleton/>}>
                            <SoghSection/>
                        </Suspense>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default HomeEscape;