import ProductsMainFeatures from "@/src/app/products/products-MainFeatures/products-MainFeatures";

const newsdata = [
    {
        img: "/images/facility-1.png",
        title: "امکانات سامانه",
        description: "توضیحات مربوط به امکانات سامانه"
    },
    {
        img: "/images/facility-2.png",
        title: "مدیریت آسان",
        description: "توضیحات مربوط به مدیریت آسان"
    },
    {
        img: "/images/facility-3.png",
        title: "دسترسی سریع",
        description: "توضیحات مربوط به دسترسی سریع"
    }
];

export default function ProductsFacilities() {
    return (
        <div className="mt-5">
            {/* Section Title */}
            <div className="container mx-auto px-5">
                <div className="flex justify-center">
                    <div className="shared-box relative cursor-pointer font-bold text-[32px] text-[#4e4e4e] transition-colors duration-300 hover:text-black">
                        <h3 className="m-0 p-0 text-[22px] lg:text-[32px]">
                            امکانات سامانه
                        </h3>

                        <div className="dd absolute right-0 h-[6px] w-[100px] rounded-full bg-[#ebb26c] transition-all duration-300 hover:w-full" />
                    </div>
                </div>
            </div>

            {/* Facilities */}
            <div className="mt-8 rounded-t-[250px] bg-[#f8f8f8] px-5 pt-10">
                <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                    {newsdata.map((item, index) => (
                        <div key={index} className="my-4">
                            <div className="my-2">
                                {/* Image */}
                                <div className="flex justify-center">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="aspect-square size-20 rounded-full object-cover"
                                    />
                                </div>

                                {/* Title */}
                                <h3 className="mt-2 text-center text-[24px] font-bold text-[#2a2e6b]">
                                    {item.title}
                                </h3>

                                {/* Description */}
                                <div className="flex justify-center">
                                    <p className="w-1/2 text-center text-[18px]">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
