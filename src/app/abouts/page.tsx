import AboutSidebar from "@/src/app/abouts/abouts-sidebar/abouts-sidebar";
import AboutsBanner from "@/src/app/abouts/abouts-banner/abouts-banner";

export default function AboutPage() {
    return (
        <main dir="rtl" className="container mx-auto my-5 px-[75px]">
            <AboutsBanner/>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

                <aside className="lg:col-span-3">
                    <AboutSidebar />
                </aside>

                <div className="min-w-0 lg:col-span-9">

                </div>

            </div>
        </main>
    );
}
