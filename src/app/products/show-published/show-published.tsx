import Link from "next/link";

export default function ProductsPublished() {
    const images = [
        {
            src: "/img/Rectangle9162321312.png",
            alt: "نمونه اول",
            href: "https://cafebazaar.ir/app/ir.isca.eshragh"
        },
        {
            src: "/img/Rectangle9163122.png",
            alt: "نمونه دوم",
            href: "https://cafebazaar.ir/app/ir.goftyar.falsafi"
        },
        {
            src: "/img/Rectangle916412.png",
            alt: "نمونه سوم",
            href: "https://cafebazaar.ir/app/ir.nimehdovom"
        },
        {
            src: "/img/Rectangle91651.png",
            alt: "نمونه چهارم",
            href: "https://cafebazaar.ir/app/ir.isca.rozbarg"
        },
    ];

    return (
        <section className="container mx-auto px-4">
            <div className="flex flex-wrap">
                {/* Animated Title */}
                <div className="mt-12 mb-6 flex w-full justify-center">
                    <div className="group relative cursor-pointer pb-4">
                        <h3 className="relative z-10 m-0 p-0 text-[22px] font-bold text-[#4e4e4e] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-black lg:text-[32px]">
                            نمونه های منتشر شده
                        </h3>

                        {/* Animated Underline */}
                        <div className="absolute bottom-0 right-0 h-[6px] w-[70px] rounded-full bg-[#ebb26c] transition-all duration-500 ease-out group-hover:w-full group-hover:shadow-[0_0_15px_#ebb26c]" />
                    </div>
                </div>

                {/* Image Gallery */}
                <div className="mt-2 w-full">
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {images.map((image, index) => (
                            <Link
                                href={image.href}
                                key={image.src}
                                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gray-100 shadow-sm transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-[0_15px_35px_rgba(235,178,108,0.3)]"
                                style={{ transitionDelay: `${index * 70}ms` }}
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className=" nslookup github.com object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100" />

                                {/* Animated Border */}
                                <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#ebb26c] opacity-0 scale-95 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100" />

                                {/* Bottom Decoration */}
                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#ebb26c] transition-all duration-500 group-hover:w-full" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
