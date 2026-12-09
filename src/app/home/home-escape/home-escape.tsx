import React from 'react';
import Titlesection from "@/src/app/viwes/shared/titlesection";
import HomeEscapeFanos from "@/src/app/home/home-escape/home-escape-fanos/home-escape-fanos";
import HomeEscapeKarizman from "@/src/app/home/home-escape/ home-escape-karizman/ home-escape-karizman";
import HomeEscapeDal from "@/src/app/home/home-escape/home-escape-dal/home-escape-dal";
import HomeEscapeSogh from "@/src/app/home/home-escape/home-escape-sogh/home-escape-sogh";

async function HomeEscape() {
    const res = await fetch(
        "https://ishragh.ir/v1/homepage/fanos?page=1&limit=10",
        {
            headers: {
                "Accept": "application/json",
                "Accept-Language": "fa",
            },
            cache: "no-store",
        }
    );

    const data = await res.json();

    console.log(data);
    const dataHomeEscapeFanos =data.data

    return (
        <div className={'mt-20'}>
            <div className="flex justify-center">
                <Titlesection title={'گریزی به ارکان اشراق'}/>
            </div>

            <section>
                <div className="flex flex-col gap-10 md:gap-16 w-full">
                    <div className="relative w-full min-w-0">
                        <HomeEscapeFanos dataHomeEscapeFanospus={dataHomeEscapeFanos}/>
                    </div>

                    <div className="relative w-full min-w-0">
                        <HomeEscapeKarizman/>
                    </div>

                    <div className="relative w-full min-w-0">
                        <HomeEscapeDal/>
                    </div>

                    <div className="relative w-full min-w-0">
                        <HomeEscapeSogh/>
                    </div>
                </div>
            </section>

        </div>
    );
}

export default HomeEscape;
