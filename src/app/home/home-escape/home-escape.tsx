import React, {Suspense} from 'react';
import Titlesection from "@/src/app/viwes/shared/titlesection";
import HomeEscapeFanos, {
    FanosRow,
    RowType
} from "@/src/app/home/home-escape/home-escape-fanos/home-escape-fanos";
import HomeEscapeDal from "@/src/app/home/home-escape/home-escape-dal/home-escape-dal";
import HomeEscapeSogh from "@/src/app/home/home-escape/home-escape-sogh/home-escape-sogh";
import HomeEscapeKarizman from "@/src/app/home/home-escape/ home-escape-karizman/ home-escape-karizman";

const BASE = "https://ishragh.ir/v1/homepage/fanos";

async function fetchRow(rowType?: string): Promise<FanosRow | null> {
    const params = new URLSearchParams({page: "1", limit: "10"});

    if (rowType) params.set("row_type", rowType);

    try {
        const res = await fetch(`${BASE}?${params.toString()}`, {
            headers: {
                Accept: "application/json",
                "Accept-Language": "fa",
            },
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
            <div className="container mx-auto px-10   xl:px-28">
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
                                    <div className="flex flex-col justify-center items-center">

                                    </div>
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


//  HomeEscapeKarizman Data
interface KarizmanResponse {
    data: any;
}


// HomeEscapeKarizman Data





async function HomeEscape() {
    const [resKarizman, resDal] = await Promise.all([
        fetch(
            "https://ishragh.ir/v1/homepage/karizman?page=1&limit=10",
            {
                headers: {
                    Accept: "application/json",
                    "Accept-Language": "fa",
                },
                cache: "no-store",
            }
        ),
        fetch(
            "https://ishragh.ir/v1/homepage/teams?page=1&limit=10",
            {
                headers: {
                    Accept: "application/json",
                    "Accept-Language": "fa",
                },
                cache: "no-store",
            }
        ),
    ]);

    const jsonKarizman = resKarizman.ok
        ? await resKarizman.json()
        : null;

    const jsonDal = resDal.ok
        ? await resDal.json()
        : null;

    const dataKarizman = Array.isArray(jsonKarizman?.data?.items)
        ? jsonKarizman.data.items
        : [];

    const dataDal = Array.isArray(jsonDal?.data?.items)
        ? jsonDal.data.items
        : [];

    return (
        <div className="mt-20">
            <div className="flex justify-center">
                <Titlesection title="گریزی به ارکان اشراق" />
            </div>

            <section>
                <div className="flex flex-col gap-10 md:gap-16 w-full">

                    <div className="relative w-full min-w-0">
                        <Suspense fallback={<FanosSkeleton />}>
                            <FanosSection />
                        </Suspense>
                    </div>

                    <div className="relative w-full min-w-0">
                        <HomeEscapeKarizman
                            karizmanDatapus={dataKarizman}
                        />
                    </div>

                    <HomeEscapeDal data={dataDal} />

                    <HomeEscapeSogh />

                </div>
            </section>
        </div>
    );
}


export default HomeEscape;