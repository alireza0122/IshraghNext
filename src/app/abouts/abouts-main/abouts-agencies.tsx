import SharedBox from "@/src/app/viwes/shared/SharedBox";

export type AgencyImage = {
    path: string;
    url: string;
};

export type Agency = {
    title: string;
    address: string;
    phone: string;
    mobile?: string;
    postal_code?: string;
    images: AgencyImage[];
};

export type DataAgencies = {
    key: string;
    title: string;
    items: Agency[];
};

type AboutsAgenciesProps = {
    dataagencies?: DataAgencies;
};

function AboutsAgencies({ dataagencies }: AboutsAgenciesProps) {
    if (!dataagencies?.items?.length) return null;

    return (
        <section dir="rtl" className="w-full py-10">
            <SharedBox title={dataagencies.title} />

            <div className=" ">
                {dataagencies.items.map((agency) => {
                    const [cover, ...others] = agency.images;

                    return (
                        <article
                            key={agency.title}
                            className="group mt-5 rounded-[25px] border border-transparent bg-white pb-3 transition duration-300 hover:border-[#36B7B4]/30 hover:shadow-[0_10px_30px_rgba(54,183,180,0.15)]"
                        >
                            <h3 className="flex rounded-[15px] bg-[#FFF3B8] p-3 text-base font-bold text-[#1F6F6D] transition-colors duration-300 group-hover:bg-[#FFE46B]">
                                {agency.title}
                            </h3>

                            <div className="space-y-2 p-5 text-sm leading-7 text-slate-600">
                                <p>آدرس: {agency.address}</p>
                                <p>
                                    تلفن:{" "}
                                    <a href={`tel:${agency.phone}`} className="font-medium text-[#1F6F6D] underline-offset-4 transition-colors hover:text-[#36B7B4] hover:underline">
                                        <bdi>{agency.phone}</bdi>
                                    </a>
                                </p>
                                {agency.mobile && (
                                    <p>
                                        همراه:{" "}
                                        <a href={`tel:${agency.mobile}`} className="font-medium text-[#1F6F6D] underline-offset-4 transition-colors hover:text-[#36B7B4] hover:underline">
                                            <bdi>{agency.mobile}</bdi>
                                        </a>
                                    </p>
                                )}
                                {agency.postal_code && (
                                    <p>کد پستی: <bdi>{agency.postal_code}</bdi></p>
                                )}
                            </div>

                            {others.length > 0 && (
                                <div className="grid grid-cols-3 gap-2 px-4 pt-2">
                                    {others.map((image, index) => (
                                        <div key={image.path} className="overflow-hidden rounded-xl">
                                            <img
                                                src={image.url}
                                                alt={`${agency.title} - تصویر ${index + 2}`}
                                                loading="lazy"
                                                className="h-[100%] w-full object-cover transition duration-500 hover:scale-110 hover:brightness-105"
                                            />
                                        </div>
                                    ))}
                                    {cover && (
                                        <div className="overflow-hidden rounded-xl">
                                            <img
                                                src={cover.url}
                                                alt={agency.title}
                                                loading="lazy"
                                                className="h-[100%] w-full object-cover transition duration-500 hover:scale-110 hover:brightness-105"
                                            />
                                        </div>
                                    )}
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

export default AboutsAgencies;