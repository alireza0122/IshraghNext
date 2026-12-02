import React from 'react';
import Image from "next/image";
import Titlesection from "@/src/app/viwes/shared/titlesection";

function HomeColleagues() {
    return (
        <div className={'mt-20'}>

            <div className=" flex justify-center w-full  ">
                <Titlesection title={'همکاران و همراهان'}/>
            </div>

            <div className="w-full flex flex-col items-center mt-10 px-4">



                {/* Logos Wrapper */}
                <div className="
    relative isolate w-full max-w-[960px]

    before:content-['']
    before:absolute
    before:z-0
    before:w-[90%]
    before:h-[90%]
    before:top-[-10px]
    before:left-[-10px]
    before:rounded-[35px]
    before:bg-[linear-gradient(263.23deg,#27BDBC_0%,#F9D325_100%)]

    after:content-['']
    after:absolute
    after:z-0
    after:w-[90%]
    after:h-[90%]
    after:bottom-[-10px]
    after:right-[-10px]
    after:rounded-[35px]
    after:bg-[linear-gradient(263.23deg,#27BDBC_0%,#F9D325_100%)]
">

                    {/* White Box */}
                    <div className="relative z-10 bg-white
            flex items-center justify-between
            flex-wrap
            gap-8
            border border-[#D3D3D3]
            px-8 md:px-12
            py-8
            rounded-[30px]
            w-full">

                        <Image
                            className="w-[65px] h-[80px] lg:w-[80px] lg:h-[80px] object-contain"
                            src="/img/mefrj.jpg"
                            alt="همکار"
                            width={250}
                            height={250}
                        />

                        <Image
                            className="w-[65px] h-[80px] lg:w-[80px] lg:h-[80px] object-contain"
                            src="/img/hmkar3.jpg"
                            alt="همکار"
                            width={250}
                            height={250}
                        />

                        <Image
                            className="w-[65px] h-[80px] lg:w-[80px] lg:h-[80px] object-contain"
                            src="/img/hmkar2.jpg"
                            alt="همکار"
                            width={250}
                            height={250}
                        />

                        <Image
                            className="w-[65px] h-[80px] lg:w-[80px] lg:h-[80px] object-contain"
                            src="/img/dt.jpg"
                            alt="همکار"
                            width={250}
                            height={250}
                        />

                    </div>
                </div>
            </div>



        </div>
    );
}

export default HomeColleagues;




