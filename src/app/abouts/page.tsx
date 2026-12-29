import AboutSidebar from "@/src/app/abouts/abouts-sidebar/abouts-sidebar";
import AboutsBanner from "@/src/app/abouts/abouts-banner/abouts-banner";
import AboutsIntro from "@/src/app/abouts/abouts-main/abouts-intro";
import Services from "@/src/app/abouts/abouts-main/abouts-services";
import AboutsFields from "@/src/app/abouts/abouts-main/abouts-fields";
import Industries from "@/src/app/abouts/abouts-main/industries";


const arenas = [
    { id: "digital", title: "دیجیتال محور", description: "متن توضیحات" },
    { id: "physical", title: "فیزیک محور", description: "متن توضیحات" },
    { id: "service", title: "خدمات محور", description: "متن توضیحات" },
    {
        id: "knowledge",
        title: "دانش محور",
        description:
            "فضای مجازی و صنایع دیجیتال، میدان بسیار وسیع و بزرگی است که می‌توانند کسب و کارهای مختلف و متنوعی را در خود جای دهد. هر ایده و کسب کاری که در حوزه فضای مجازی و دیجیتال بتواند ارزش‌های فرهنگی به وجود بیاورد می‌تواند در این مرکز پذیرش شود.",
    },
];
export default function AboutPage() {
    return (
        <main dir="rtl" className="container mx-auto my-5 px-[75px]">
            <AboutsBanner/>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

                <aside className="lg:col-span-3">
                    <AboutSidebar/>
                </aside>

                <div className="min-w-0 lg:col-span-9 mt-7">

                    <div className="">
                        <AboutsIntro/>
                    </div>
                    <div className="">
                        <AboutsFields items={arenas}/>
                    </div>
                    <div className="">
                        <Services/>
                    </div>
                    <div className="">
                        <Industries />
                    </div>

                </div>

            </div>
        </main>
    );
}
