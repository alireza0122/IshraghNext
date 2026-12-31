import SharedBox from "@/src/app/viwes/shared/SharedBox";

export type ServiceItem = {
    number: number;
    title: string;
};

export type ServicesData = {
    title?: string;
    intro?: string;
    items?: ServiceItem[];
};

type ServicesProps = {
    ServicesDataPus?: ServicesData;
};


export default function Services({ServicesDataPus = {},}: ServicesProps) {
    return (
        <section id="Services" className="mt-12 scroll-mt-[100px]">
            <SharedBox title={ServicesDataPus?.title || "خدمات" }/>

            <p className="mb-4 text-base text-[#1a1b27]">
                {ServicesDataPus?.intro}
            </p>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {ServicesDataPus?.items?.map((item, index) => (
                    <div
                        key={index}
                        className="flex h-[80px] cursor-pointer items-center overflow-hidden rounded-[15px] border border-[#D3D3D3] bg-white p-1 text-center font-bold transition-colors hover:bg-[rgba(172,197,221,0.13)]"
                    >
                        <p
                            className={`m-0 w-[64px] h-[64px] shrink-0 rounded-[15px] p-2 text-2xl text-white flex items-center justify-center ${
                                index % 2 === 0 ? "bg-[#f9d141]" : "bg-[#2fbdbc]"
                            }`}
                        >
                            {item.number}
                        </p>

                        <div className="flex w-full justify-center">
                            <h3 className="m-0 p-0 text-sm font-bold leading-[1.2] min-[992px]:text-base px-3">
                                {item.title}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
