import React from 'react';

function news() {
    return (
        <div className={'mt-10'}>
            <div className="flex justify-center">
                <div className="group relative pb-3     ">
                    <h1 className="relative md:text-[32px] text-[20px] text-[#18A1A1] font-[700] cursor-pointer">
                        آرشیو اخبار
                        <span
                            className="absolute -bottom-1 left-1/2 mt-2 -translate-x-1/2 h-[6px] w-[100%] lg:w-[20%] rounded-full bg-[#F9D325] transition-all duration-300 group-hover:w-full"/>
                    </h1>
                </div>
            </div>
        </div>
    );
}

export default news;