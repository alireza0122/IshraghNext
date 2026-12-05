import React from 'react';
import HomeBanner from "@/src/app/home/home-banner/home-banner";
import HomePillars from "@/src/app/home/home-pillars/home-pillars";
import HomeNews from "@/src/app/home/home-news/home-news";
import HomeDashboard from "@/src/app/home/home-dashboard/home-dashboard";
import HomeAmar from "@/src/app/home/home-amar/home-amar";
import HomeEscape from "@/src/app/home/home-escape/home-escape";
import HomeColleagues from "@/src/app/home/home-colleagues/home-colleagues";

async function Home() {

    const res = await fetch(
        "https://ishragh.ir/v1/homepage?page=1&limit=50",
        {
            headers: {
                "Accept": "application/json",
                "Accept-Language": "fa",
            },
            cache: "no-store",
        }
    );

    const data = await res.json();
    console.log(data)

    // console.log(data);
    const dataHomebanner =data.data.page_settings
    const dataHomePillars =data.data.page_settings
    console.log(dataHomePillars)
    const dataHomeNews =data.data.news.data

    return (
        <div>


            <HomeBanner dataHomebannerpus={dataHomebanner}/>


            <HomePillars dataHomePillarspus={dataHomePillars}/>
            <HomeNews dataHomeNewspus={dataHomeNews} />
            <HomeDashboard />
            <HomeAmar />
            <HomeEscape />

            <HomeColleagues />
        </div>
    );
}

export default Home;
