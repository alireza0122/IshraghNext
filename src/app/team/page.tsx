import React, {Suspense} from "react";
import TeamTeam from "@/src/app/team/team-team/team-team";

const API = "https://ishragh.ir/v1/teams";
const FILTER_API = "https://ishragh.ir/v1/teams/filters";
let centralId:number  = 0
let ideaTypeId:number  = 0
centralId = 0
ideaTypeId = 5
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
function SearchParamsGenerate():string{
    let params:string ='limit=6&page=1';
    if (centralId !== 0){
        params += '&central_id=' + centralId
    }
    if (ideaTypeId !== 0){
        params += '&idea_type_id=' + ideaTypeId
    }
    return '?'+params
}




async function TeamTeamBox() {
    console.log(API+ SearchParamsGenerate())
    const [teamResponse, filterResponse] = await Promise.all([
        fetchApi(API+ SearchParamsGenerate()),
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

            <TeamTeam data={data} filtersData={filters}/>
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
