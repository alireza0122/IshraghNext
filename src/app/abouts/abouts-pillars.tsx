
import Image from "next/image";
import SharedBox from "@/src/app/viwes/shared/SharedBox";

export interface PillarImage {
    path: string;
    url: string;
}

export interface Pillar {
    key: string;
    name: string;
    title: string;
    logo: PillarImage;
    image: PillarImage;
    paragraphs: string[];
}

export interface DataPillars {
    key: string;
    title: string;
    items: Pillar[];
}

interface AboutsPillarsProps {
    DataPillarsPus: DataPillars;
}

function AboutsPillars({ DataPillarsPus }: AboutsPillarsProps) {
    return (
        <section
            id="Pillars"
            dir="rtl"
            className="mt-12 scroll-mt-[100px]"
        >
            <div className="my-4">
                <SharedBox title={DataPillarsPus.title} />
            </div>

            {DataPillarsPus.items.map((item) => (
                <article key={item.key}>
                    <div className="my-6 flex h-[147px] items-center gap-4 rounded-l-3xl bg-gradient-to-r from-[#F0F0F7] to-[#F0F0F7]/0">

                        <img
                            src={item.logo.url}
                            alt={item.name}

                            className="h-[147px] w-[147px] object-contain"
                        />

                        <div className="flex flex-col">
                            <p className="mb-4 text-[18px] font-bold">
                                {item.title}
                            </p>
                        </div>
                    </div>

                    <div className="mb-4 space-y-3 text-justify text-base font-normal leading-6 text-[#373F47]">
                        {item.paragraphs.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>

                    <div className="relative my-6 flex w-full justify-center overflow-hidden rounded-xl">
                        <img
                            src={item.image.url}
                            alt={item.name}
                            className="h-auto w-full max-w-[400px] object-contain"
                        />
                    </div>
                </article>
            ))}
        </section>
    );
}

export default AboutsPillars;
