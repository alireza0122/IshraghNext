import AboutSidebar from "@/src/app/abouts/abouts-sidebar/abouts-sidebar";
import AboutsBanner from "@/src/app/abouts/abouts-banner/abouts-banner";
import AboutsIntro from "@/src/app/abouts/abouts-main/abouts-intro";
import Services from "@/src/app/abouts/abouts-main/abouts-services";
import AboutsFields from "@/src/app/abouts/abouts-main/abouts-fields";
import Industries from "@/src/app/abouts/abouts-main/industries";
import AboutsPillars from "@/src/app/abouts/abouts-pillars";

export default async function AboutPage() {
    const res = await fetch(
        "https://ishragh.ir/v1/about?page=1&limit=10",
        {
            headers: {
                "Accept": "application/json",
                "Accept-Language": "fa",
            },
            cache: "no-store",
        }
    );

    const data = await res.json();


    const Aboutsbanner = data.data.banner
    const AboutSidebarMenu = data.data.menu
    const AboutIntroData = data.data.sections.know
    const AboutsFieldsData = data.data.sections.arena
    const ServicesData = data.data.sections.services


    return (
        <main dir="rtl" className="container mx-auto my-5 px-[75px]">

            <div className="mb-[20px]">

                <AboutsBanner AboutsbannerPus={Aboutsbanner}/>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

                <aside className="lg:col-span-3" id={"#know"}>
                    <AboutSidebar AboutSidebarMenuPus={AboutSidebarMenu} />
                </aside>

                <div className="min-w-0 lg:col-span-9 mt-7">

                    <div>
                        <AboutsIntro AboutIntroDataPus={AboutIntroData} />
                    </div>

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
                        <AboutsPillars />
                    </div>




                </div>
            </div>
        </main>
    );
}