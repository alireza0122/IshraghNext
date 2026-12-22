import React, {Suspense} from "react";
import TeamHaeder from "@/src/app/team/team-haeder/team-haeder";
import TeamTeam from "@/src/app/team/team-team/team-team";

const API = "https://ishragh.ir/v1/teams";
const FILTER_API = "https://ishragh.ir/v1/teams/filters";

async function fetchApi(url: string): Promise<any> {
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

async function TeamTeamBox() {

    const [teamResponse, filterResponse] = await Promise.all([
        fetchApi(API),
        fetchApi(FILTER_API),
    ]);


    const data =
        Array.isArray(teamResponse?.data?.items)
            ? teamResponse.data.items
            : Array.isArray(teamResponse?.data)
                ? teamResponse.data
                : Array.isArray(teamResponse)
                    ? teamResponse
                    : [];


    const filters = filterResponse?.data ?? filterResponse;
    //
    // console.log("TEAM DATA:", data);
    // console.log("FILTER DATA:", filters);

    return (
        <>
            <TeamHaeder FiltersDatapus={filters}/>
            <TeamTeam DalDatapus={data} filterspus={filters}/>
        </>
    );
}

export default function Team() {
    return (
        <div className="container mx-auto px-30">
            <Suspense
                fallback={<div>Loading team...</div>}
            >
                <TeamTeamBox/>
            </Suspense>
        </div>
    );
}
