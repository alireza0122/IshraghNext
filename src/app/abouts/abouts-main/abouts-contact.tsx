import SharedBox from "@/src/app/viwes/shared/SharedBox";

export type DataRelationship = {
    key: string;
    title: string;
    map_image: {
        path: string;
        url: string;
    } | null;
    address: string;
    phone: string;
    mobile: string;
    fax: string;
    email: string;
};

type AboutsContactProps = {
    datarelationshipPus?: DataRelationship;
};

const NESHAN_URL =
    "https://neshan.org/maps/places/65269b3194a31e3245e6d855d374fd36#c34.636-50.879-19z-0p";

function AboutsContact({ datarelationshipPus }: AboutsContactProps) {
    if (!datarelationshipPus) return null;

    const { title, map_image, address, phone, mobile, fax, email } = datarelationshipPus;

    const contactItems = [
        { title: "آدرس", value: address, icon: "⌖" },
        { title: "تلفن", value: phone, icon: "♧" },
        { title: "تلفن همراه", value: mobile, icon: "▯" },
        { title: "فکس", value: fax, icon: "▤" },
        { title: "ایمیل", value: email, icon: "✉" },
    ];

    return (
        <section dir="rtl" className="w-full py-10">
            <SharedBox title={title} />

            <div
                className="relative mt-8 flex min-h-[480px] w-full items-center justify-end overflow-hidden rounded-[30px] border border-gray-100 bg-center bg-no-repeat p-4 transition duration-300 hover:border-[#36B7B4]/30 hover:shadow-[0_10px_30px_rgba(54,183,180,0.15)] md:p-6"
                style={
                    map_image?.url
                        ? { backgroundImage: `url("${map_image.url}")` }
                        : undefined
                }
            >
                <div className="w-full max-w-[290px] rounded-[25px] border border-transparent bg-white/95 px-4 py-5 shadow-[0_0_15px_rgba(0,0,0,0.12)] backdrop-blur-md transition duration-300 hover:border-[#36B7B4]/30 hover:shadow-[0_10px_30px_rgba(54,183,180,0.25)]">
                    {contactItems.map((item) => (
                        <div
                            key={item.title}
                            className="group border-b border-gray-200 px-2 py-3 transition-colors duration-300 last-of-type:border-b-0 hover:bg-[#FFF3B8]/50"
                        >
                            <div className="flex items-center gap-2 text-[#1F6F6D]">
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF7F7] text-xl transition-colors duration-300 group-hover:bg-[#FFE46B]">
                                    {item.icon}
                                </span>
                                <span className="font-bold">{item.title}</span>
                            </div>

                            <p className="mt-2 break-words text-sm leading-7 text-slate-600">
                                <bdi>{item.value}</bdi>
                            </p>
                        </div>
                    ))}

                    <a
                        href={NESHAN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 block rounded-xl bg-[#1F6F6D] py-2 text-center text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#36B7B4] hover:shadow-lg"
                    >
                        مشاهده در نشان
                    </a>
                </div>
            </div>
        </section>
    );
}

export default AboutsContact;