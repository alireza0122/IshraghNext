
import SharedBox from "@/src/app/viwes/shared/SharedBox";

export type ServiceItem = {
    number: number | string;
    title: string;
    color: string;
    svg?: string;
};

type ServicesProps = {
    services?: ServiceItem[];
};

export default function Services({
                                     services = [],
                                 }: ServicesProps) {
    return (
        <section id="Services" className="mt-12 scroll-mt-[100px]">
            <SharedBox title="خدمات" />

            <p className="mb-4 text-base text-[#1a1b27]">
                برخی خدمات این مرکز عبارتند از:
            </p>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {services.map((item, index) => (
                    <div
                        key={`${item.number}-${index}`}
                        className="flex cursor-pointer items-center overflow-hidden rounded-[15px] border border-[#D3D3D3] bg-white p-1 text-center font-bold transition-colors hover:bg-[rgba(172,197,221,0.13)]"
                    >
                        <p
                            className="m-0 w-[60px] shrink-0 rounded-[15px] p-2 text-2xl text-white"
                            style={{
                                backgroundColor: item.color || "#215ac9",
                            }}
                        >
                            {item.number}
                        </p>

                        <div className="flex w-full justify-center">
                            <h3 className="m-0 p-0 text-sm font-bold leading-[1.2] min-[992px]:text-base">
                                {item.title}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
