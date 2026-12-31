import React from 'react';
import SharedBox from "@/src/app/viwes/shared/SharedBox";
import Image from "next/image";


type AboutIntroDataType = {
    AboutIntroDataPus: AboutIntroData;
};

type AboutIntroData = {
    subtitle: string,
    title: string,
    body: string,
    images: imgtype[],
};
type imgtype = {
    path: string,
    url: string,
}


function AboutsIntro({AboutIntroDataPus}: AboutIntroDataType) {
    return (
        <div>
            <div className="mb-[20px]">
                <SharedBox title={AboutIntroDataPus.title}/>
            </div>
            <h1 className={'text-[#333333] text-[18px] font-[700] my-[27px]'}>
                {AboutIntroDataPus.subtitle}
            </h1>
            <p className={'text-[16px] text-[#373F47] text-justify'}>{AboutIntroDataPus.body}</p>

            <div className="flex gap-4 mt-4">
                {
                    AboutIntroDataPus.images.map((item, index)=>(
                        <div key={index} className="overflow-hidden rounded-[20px] w-1/1">
                            <img className={'hover:scale-[1.05] w-1/1 rounded-[20px]'} src={item.url} alt={'scs'} />
                        </div>
                    ))
                }

            </div>

        </div>
    );
}

export default AboutsIntro;
