    import React, { Suspense } from "react";
    import TeamHaeder from "@/src/app/team/team-haeder/team-haeder";
    import TeamTeam from "@/src/app/team/team-team/team-team";

    const API = "https://ishragh.ir/v1/teams";
    const FILTER_API = "https://ishragh.ir/v1/teams/filters";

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



            if (!res.ok) {
                console.error("TEAM BODY:", await res.text());
                return [];
            }
            const json = await res.json();
            console.log(json)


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
        const [data, filters] = await Promise.all([
            fetchItems(API),
            fetchItems(FILTER_API),
        ]);

        return (
            <TeamTeam
                DalDatapus={data}
                FiltersData={filters}
            />
        );
    }


    export default function Team() {
        return (
            <>
                <div className="container mx-auto px-30">
                    <TeamHaeder />

                    <Suspense fallback={<div>  L o a d i n g t e a  m ...  ...  ...  </div>}>
                        <TeamTeamBox />
                    </Suspense>
                </div>
            </>
        );
    }