import Link from "next/link";

type Service = { title: string; label: string; href: string; disabled?: boolean };
type Group = { name: string; services: Service[] };

const groups: Group[] = [
    {
        name: "هنری",
        services: [
            {title: "ریگار", label: "واحد تدوین", href: ""},
            {title: "دیریژنه", label: "استودیو", href: ""},
            {title: "خلاق مدیا", label: "رسانه", href: "https://www.aparat.com/noavari_dte"},
        ],
    },
    {
        name: "خدمات",
        services: [
            {title: "صُفه", label: "اتاق گفت‌وگو", href: ""},
            {title: "کلاس", label: "تالار آموزشی", href: ""},
            {title: "پرچین", label: "سالن کنفرانس", href: ""},
        ],
    },
    {
        name: "توسعه توان",
        services: [
            {title: "نارنج", label: "شبکه مشاوره", href: ""},
            {title: "ترنج", label: "کارگزاران", href: "", disabled: true},
            {title: "کوشک", label: "تور بازدید", href: "", disabled: true},
        ],
    },
];

/* نشان زرد: هنگام هاور روی ردیف، خورشید بزرگ‌تر و پرتوها کشیده‌تر می‌شوند */
function Mark() {
    const move = "transition-transform duration-500 motion-reduce:transition-none";
    return (
        <svg aria-hidden="true" width="72" height="44" viewBox="28.5 -0.5 41 24" fill="none" className="shrink-0 overflow-visible">
            <circle cx="38" cy="14" r="9" fill="#F9D325"
                    className={`${move} [transform-box:fill-box] origin-center group-hover/row:scale-110`}/>
            <g stroke="#F9D325" strokeWidth="1.4" strokeLinecap="round"
               className={`${move} group-hover/row:translate-x-[2px]`}>
                <path d="M66 .8C62 4.500 55.500 7.500 52 8.600"/>
                <path d="M64 10.200C60.500 12.100 55.500 13.100 53 13.500"/>
                <path d="M68 17.100C63 18.900 55.500 19.100 52 18.800"/>
            </g>
        </svg>
    );
}

function ServiceCard({title, label, href, disabled}: Service) {
    const base = "flex  min-h-[115px] flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-4 text-center";

    if (disabled) {
        return (
            <div aria-disabled="true" className={`${base} cursor-not-allowed border-dashed border-gray-300 bg-gray-50`}>
                <span className="text-[17px] font-bold text-gray-400 md:text-[20px]">{title}</span>
                <span className="text-[12px] text-gray-500 md:text-[14px]">{label}</span>
                <span className="rounded-full bg-[#F9D325]/30 px-2 text-[11px] text-gray-600">به‌زودی</span>
            </div>
        );
    }

    const external = href.startsWith("http");

    return (
        <Link
            href={href || "#"}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`${base} group/card relative overflow-hidden border-[#27BDBC]/20 bg-white
                transition duration-300 hover:-translate-y-1 hover:border-[#18A1A1] hover:shadow-[0_12px_24px_rgba(39,189,188,0.3)]
                focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#F9D325]
                active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none`}
        >
            {/* رنگ فیروزه‌ای که از پایین کارت بالا می‌آید */}
            <span aria-hidden="true"
                  className="absolute inset-0 translate-y-full bg-[#18A1A1] transition-transform duration-300 group-hover/card:translate-y-0 group-focus-visible/card:translate-y-0 motion-reduce:transition-none"/>
            <span className="relative text-[17px] font-bold text-[#18A1A1] transition-colors group-hover/card:text-white group-focus-visible/card:text-white md:text-[20px]">
                {title}
            </span>
            <span className="relative rounded-full bg-[#27BDBC] px-3 py-1 text-[12px] text-white transition-colors group-hover/card:bg-[#F9D325] group-hover/card:text-gray-900 group-focus-visible/card:bg-[#F9D325] group-focus-visible/card:text-gray-900 md:text-[14px]">
                {label}
            </span>
        </Link>
    );
}

export default function VisitBanner() {
    return (
        <section dir="rtl" className="container mx-auto mt-10 px-3 sm:px-4 md:px-8 lg:mt-20 xl:px-[110px]">
            <h2 className="mb-6 text-[22px] font-bold leading-relaxed text-[#18A1A1] lg:mb-10 lg:text-[32px] text-center">
                سامانه رزرو خدمات خانه خلاق و نوآوری اشراق
            </h2>

            <div className="flex flex-col gap-5 lg:gap-8">
                {groups.map((group) => (
                    <div
                        key={group.name}
                        className="group/row grid grid-cols-1 gap-4 rounded-[24px] bg-white p-4 shadow-[0_10px_30px_rgba(193,193,193,0.3)] transition-shadow duration-300 hover:shadow-[0_14px_40px_rgba(39,189,188,0.18)] lg:grid-cols-4 lg:items-center lg:p-6"
                    >
                        <div className="flex items-center justify-center gap-3 lg:justify-start  ">
                            <Mark/>
                            <h3 className="text-[20px] font-bold text-gray-800 ">{group.name}</h3>
                        </div>

                        <ul className="grid grid-cols-3 gap-2 sm:gap-4 lg:col-span-3">
                            {group.services.map((service) => (
                                <li key={service.title}>
                                    <ServiceCard {...service}/>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}