import React, {Suspense} from "react";
import TeamTeam from "@/src/app/team/team-team/team-team";
import {Filters, getTeams} from "@/src/app/team/team-team/getTeams";

// این صفحه برای نمایش فرم به آدرس (searchParams) نیاز دارد؛ پس اجازه‌ی رندر مسدودکننده می‌دهیم
export const instant = false;

type SearchParams = Record<string, string | string[] | undefined>;

const FILTER_API = "https://ishragh.ir/v1/teams/filters";

async function getFilters() {
    try {
        const res = await fetch(FILTER_API, {
            headers: {Accept: "application/json", "Accept-Language": "fa"},
            // گزینه‌های فیلتر کم تغییر می‌کنند؛ کش می‌شوند تا فرم سریع نمایش داده شود
            next: {revalidate: 3600},
        });
        if (!res.ok) return null;
        const json = await res.json();
        return json?.data ?? json;
    } catch (error) {
        console.error("Failed to fetch:", error);
        return null;
    }
}

async function TeamList({filters, filtersData}: { filters: Filters; filtersData: any }) {
    const teams = await getTeams(filters, 1);

    return (
        <TeamTeam
            data={teams?.items ?? []}
            total={teams?.total ?? null}
            hasMore={teams?.hasMore ?? false}
            filtersData={filtersData}
            initialFilters={filters}
        />
    );
}

export default async function Team({searchParams}: { searchParams: Promise<SearchParams> }) {
    const [query, filtersData] = await Promise.all([searchParams, getFilters()]);
    const read = (key: string) => {
        const value = query[key];
        return typeof value === "string" ? value : "";
    };

    const filters: Filters = {
        name: read("name"),
        category: read("category"),
        branch: read("branch"),
        field: read("field"),
        level: read("level"),
    };

    return (
        <div className="container mx-auto px-4 xl:px-30">
            {/* فرم فیلتر در حالت لودینگ هم می‌ماند؛ فقط کارت‌ها اسکلتون می‌شوند */}
            <Suspense
                fallback={
                    <TeamTeam
                        loading
                        data={[]}
                        total={null}
                        hasMore={false}
                        filtersData={filtersData}
                        initialFilters={filters}
                    />
                }
            >
                <TeamList filters={filters} filtersData={filtersData}/>
            </Suspense>
        </div>
    );
}