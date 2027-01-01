
import { Suspense } from "react";

import AboutSidebar from "@/src/app/abouts/abouts-sidebar/abouts-sidebar";
import AboutsBanner from "@/src/app/abouts/abouts-banner/abouts-banner";
import AboutsIntro from "@/src/app/abouts/abouts-main/abouts-intro";
import Services from "@/src/app/abouts/abouts-main/abouts-services";
import AboutsFields from "@/src/app/abouts/abouts-main/abouts-fields";
import Industries from "@/src/app/abouts/abouts-main/industries";
import AboutsPillars from "@/src/app/abouts/abouts-pillars";
import AboutsContact from "@/src/app/abouts/abouts-main/abouts-contact";
import AboutsAgencies from "@/src/app/abouts/abouts-main/abouts-agencies";

export default function AboutPage() {
    return (
        <Suspense fallback={<div className="container mx-auto py-10 text-center">در حال بارگذاری...</div>}>
            <AboutPageContent />
        </Suspense>
    );
}

async function AboutPageContent() {
    const res = await fetch(
        "https://ishragh.ir/v1/about?page=1&limit=10",
        {
            headers: {
                Accept: "application/json",
                "Accept-Language": "fa",
            },
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("خطا در دریافت اطلاعات صفحه درباره ما");
    }

    const data = await res.json();

    const Aboutsbanner = data.data.banner;
    const AboutSidebarMenu = data.data.menu;
    const AboutIntroData = data.data.sections.know;
    const AboutsFieldsData = data.data.sections.arena;
    const ServicesData = data.data.sections.services;
    const DataPillars = data.data.sections.pillars;
    const datarelationship = data.data.sections.relationship;
    const dataagencies = data.data.sections.agencies;
    console.log(dataagencies)
    return (
        <main dir="rtl" className="container mx-auto my-5 px-[75px]">

            <div className="mb-[20px]">
                <AboutsBanner AboutsbannerPus={Aboutsbanner} />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

                <aside className="lg:col-span-3" id="know">
                    <AboutSidebar AboutSidebarMenuPus={AboutSidebarMenu} />
                </aside>

                <div className="min-w-0 lg:col-span-9 mt-7">

                    <AboutsIntro AboutIntroDataPus={AboutIntroData} />

                    <div className="mt-[64px]">
                        <AboutsFields AboutsFieldsDataPus={AboutsFieldsData} />
                    </div>

                    <div className="mt-[64px]">
                        <Services ServicesDataPus={ServicesData} />
                    </div>

                    <div className="mt-[64px]">
                        <Industries />
                    </div>

                    <div className="mt-[64px]">
                        <AboutsPillars DataPillarsPus={DataPillars} />
                    </div>
                    <div className="">
                        <AboutsContact datarelationshipPus={datarelationship} />
                    </div>
                    <div className="">
                        <AboutsAgencies dataagencies={dataagencies} />
                    </div>

                </div>
            </div>
        </main>
    );
}
