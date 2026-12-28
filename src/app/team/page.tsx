
import React, { Suspense } from "react";
import TeamTeam from "@/src/app/team/team-team/team-team";
import {TeamSkeleton} from "@/src/app/team/team-team/TeamSkeleton";

type SearchParams = Record<string, string | string[] | undefined>;

const API = "https://ishragh.ir/v1/teams";
const FILTER_API = "https://ishragh.ir/v1/teams/filters";



type Filters = {
    name: string;
    category: string;
    branch: string;
    field: string;
    level: string;
};

async function fetchApi(url: string) {
    const COMMON_HEADERS = {
        Accept: "application/json",
        "Accept-Language": "fa",
    };

    try {
        const res = await fetch(url, {
            headers: COMMON_HEADERS,
            cache: "no-store",
        });

        const json = await res.json();

        if (!res.ok) {
            console.error("API ERROR:", json);
            return null;
        }

        return json;
    } catch (error) {
        console.error("Failed to fetch:", error);
        return null;
    }
}

const API_PARAMS: Record<keyof Filters, string> = {
    name: "title",
    category: "idea_type_id",
    branch: "central_id",
    field: "activation_categories_id",
    level: "activation_level_id",
};

function buildQuery(filters: Partial<Filters> = {}) {
    const params = new URLSearchParams({
        limit: "12",
        page: "1",
    });

    Object.entries(API_PARAMS).forEach(([key, apiKey]) => {
        const value = filters[key as keyof Filters];

        if (value?.trim()) {
            params.set(apiKey, value.trim());
        }
    });

    return `?${params.toString()}`;
}

async function TeamTeamBox({
                               searchParams,
                           }: {
    searchParams: Promise<SearchParams>;
}) {
    const query = await searchParams;

    const initialFilters: Filters = {
        name: typeof query.name === "string" ? query.name : "",
        category: typeof query.category === "string" ? query.category : "",
        branch: typeof query.branch === "string" ? query.branch : "",
        field: typeof query.field === "string" ? query.field : "",
        level: typeof query.level === "string" ? query.level : "",
    };

    const [teamResponse, filterResponse] = await Promise.all([
        fetchApi(API + buildQuery(initialFilters)),
        fetchApi(FILTER_API),
    ]);

    const data = Array.isArray(teamResponse?.data?.items)
        ? teamResponse.data.items
        : Array.isArray(teamResponse?.data)
            ? teamResponse.data
            : Array.isArray(teamResponse)
                ? teamResponse
                : [];

    const filtersData = filterResponse?.data ?? filterResponse;



    return (
        <TeamTeam
            data={data}
            filtersData={filtersData}
            initialFilters={initialFilters}

        />
    );
}

export default function Team({
                                 searchParams,
                             }: {
    searchParams: Promise<SearchParams>;
}) {
    return (
        <div className="container mx-auto px-4 xl:px-30">

            <Suspense fallback={<TeamSkeleton count={6}/>}>
                <TeamTeamBox searchParams={searchParams}/>
            </Suspense>
        </div>
    );
}
