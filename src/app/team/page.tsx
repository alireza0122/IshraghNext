import React, { Suspense } from "react";
import TeamHaeder from "@/src/app/team/team-haeder/team-haeder";
import TeamTeam from "@/src/app/team/team-team/team-team";

const API = "https://ishragh.ir/v1/teams";


async function fetchItems(url: string): Promise<any[]> {
    const COMMON_HEADERS = {
        Accept: "application/json",
        "Accept-Language": "fa",
    };
    try {
        const res = await fetch(url, {
            headers: COMMON_HEADERS,
            cache: "no-store",
        });

        console.log("TEAM STATUS:", res.status, url);

        if (!res.ok) {
            console.error("TEAM BODY:", await res.text());
            return [];
        }

        const json = await res.json();
        console.log("TEAM JSON:", JSON.stringify(json, null, 2));

        // چند ساختار رایج را پشتیبانی می‌کند
        if (Array.isArray(json)) return json;
        if (Array.isArray(json?.data)) return json.data;
        if (Array.isArray(json?.data?.items)) return json.data.items;
        if (Array.isArray(json?.items)) return json.items;

        return [];
    } catch (error) {
        console.error("Failed to fetch team:", error);
        return [];
    }
}
async function TeamTeamBox() {
    const data = await fetchItems(`${API}`);
    return <TeamTeam DalDatapus={data} />;
}

export default function Team() {
    return (
        <>
            <TeamHaeder />
            <Suspense fallback={<div>Loading team...</div>}>
                <TeamTeamBox />
            </Suspense>
        </>
    );
}