"use client"
import React from 'react';

type Option = {
    id: number;
    title: string;
};

type Category = Option & {
    icon_white_black: string;
};

type Activation = Option & {
    key: string;
};

type TopIdea = {
    id: number;
    title: string;
    trl: number | null;
    mrl: number | null;
    idea_type_id: number;
    idea_type: Option | null;
    activation_categories_id: number | null;
    category: Category | null;
};

type Team = {
    id: string;
    real_id: number;
    title: string;
    thump: string;
    central_id: number;
    team_type_id: number;
    is_company: number;
    ideas_count: number;
    team_cooperation: { title: string } | null;
    ceo: { id: number; name: string | null; avatar: string | null } | null;
    activation_levels: Activation[];
    top_idea: TopIdea | null;
};

type FiltersData = {
    idea_types: Option[];
    centrals: Option[];
    activation_categories: Option[];
};

type TeamTeamProps = {
    DalDatapus?: Team[] | null;
    filterspus?: FiltersData | null;
    total?: number | null;
};

type IdeaTypeColor = {
    color: string;
    bg: string;
    dark: string;
};

const IDEA_TYPE_COLORS: Record<number, IdeaTypeColor> = {
    2: {color: '#f57f30', bg: '#fef2ea', dark: '#b85a17'},
    3: {color: '#c41321', bg: '#f9e7e8', dark: '#262a6b'},
    4: {color: '#1b8ac7', bg: '#e8f3f9', dark: '#262a6b'},
    5: {color: '#0f8b4a', bg: '#e7f3ed', dark: '#017880'},
    6: {color: '#8b0d83', bg: '#e2cbec', dark: '#017880'},
};

const DEFAULT_IDEA_COLOR: IdeaTypeColor = {
    color: '#707070',
    bg: '#EFEFEF',
    dark: '#4a4a4a',
};

const getIdeaColor = (ideaTypeId?: number): IdeaTypeColor =>
    (ideaTypeId && IDEA_TYPE_COLORS[ideaTypeId]) || DEFAULT_IDEA_COLOR;

function TeamTeam({DalDatapus, filterspus}: TeamTeamProps) {

    console.log(DalDatapus)

    console.log(filterspus.idea_types[0].id) // فیلتر هر ایدی

    // console.log(DalDatapus.top_idea[0].idea_type_id)

    // item.top_idea.idea_type_id  id هر ایتم


    return (
        <div>

            <div className=" mt-15">
                <div className="grid grid-cols-12 gap-5 ">
                    {DalDatapus?.map((item, index) => {
                        const theme = getIdeaColor(item.top_idea?.idea_type_id);
                        const progress = (item.top_idea?.trl ?? 0) / 9;
                        const offset = 2 * Math.PI * 15 * (1 - progress);
                        return (
                            <div key={index} className="!h-auto col-span-4">
                                <div
                                    className="flex border-[#D3D3D3] border-1 shadow-[2px_2px_4px_rgba(193,193,193,0.3)]  min-h-full min-w-full   gap-[14px]  rounded-[20px] bg-white p-3">

                                    <div
                                        className="flex flex-col gap-2 justify-between max-w-[34px] ">
                                        <div
                                            className="relative  h-[40px] w-[40px] rounded-full p-[2px]"
                                            style={{backgroundColor: theme.color}}
                                        >
                                            <svg viewBox="0 0 36 36" className="  -rotate-90">
                                                <circle cx="18" cy="18" r="15" fill={theme.color}
                                                        stroke="#890d17" strokeWidth="4"/>
                                                <circle
                                                    cx="18"
                                                    cy="18"
                                                    r="15"
                                                    fill="none"
                                                    stroke={'white'}
                                                    strokeWidth="4"
                                                    strokeLinecap="round"
                                                    strokeDasharray={2 * Math.PI * 15}
                                                    strokeDashoffset={offset}
                                                />
                                            </svg>
                                            <span
                                                className="absolute inset-0 flex items-center justify-center text-[10px] font-[700]  text-white "
                                            >
                                                5 {/*{item.team_cooperation.title}*/}
                                                /
                                                    <span className="text-[13px]">4</span>
                                                                </span>
                                        </div>

                                        <div
                                            className="flex  w-full h-[100%]     items-center justify-center   rounded-[16px] "
                                            style={{backgroundColor: theme.bg}}
                                        >
                                                                <span
                                                                    className="whitespace-nowrap text-[14px] font-[700] [writing-mode:vertical-rl] rotate-180  "
                                                                    style={{color: theme.color}}
                                                                >
                                                                    {item.top_idea?.idea_type?.title}
                                                                </span>
                                        </div>
                                    </div>


                                    <div className="flex flex-col justify-between   relative gap-3">
                                        <div className=" flex max-[376px]:flex-col   gap-2 ">
                                            <div
                                                className="flex   justify-between border border-[#F4F4F4]   rounded-[12px] ">
                                                <img
                                                    src={`https://ishragh.ir/${item.thump}`}
                                                    alt={item.title}

                                                    className="h-[88px] w-[88px] object-contain xl:h-[100px] xl:w-[100px] max-[376px]:block "
                                                />

                                            </div>


                                            <div
                                                className="flex flex-row max-[376px]:flex-col shrink-0   items-start gap-10   order-0 max-[376px]:order-1  ">
                                                <div
                                                    className="overflow-hidden rounded-[12px] border border-[#F4F4F4] hidden max-[376px]:hidden">

                                                    <img
                                                        src={`https://ishragh.ir/${item.ceo.avatar}`}
                                                        alt={item.ceo.name || "CEO"}
                                                        className="h-[30px] w-[30px] shrink-0 rounded-full object-cover"
                                                    />

                                                    <div className="min-[375px]:block">
                                                        <h6 className="text-[23px] text-[#707070]   ">{item.title}</h6>


                                                        {/*<div className="flex flex-wrap gap-2">*/}
                                                        {/*    {item.activation_levels.map((cat, index) => (*/}
                                                        {/*        <span*/}
                                                        {/*            key={index}*/}
                                                        {/*            className="rounded-[4px] border border-[#D9D9D9] bg-white px-2 text-[11px] text-[#707070] bg-red-700"*/}
                                                        {/*            // style={{borderBottom: `4px solid ${item.color}`}}*/}
                                                        {/*        >*/}
                                                        {/*                                {cat.key}*/}
                                                        {/*                            </span>))}*/}
                                                        {/*</div>*/}
                                                    </div>

                                                </div>


                                            </div>

                                            <div
                                                className="flex flex-col justify-start   gap-3  max-[376px]:flex-col min-w-0 flex-1   md:pt-3 order-1 max-[376px]:order-0">
                                                <h3
                                                    className="text-[16px] font-[700] leading-6"
                                                    style={{color: theme.color}}
                                                >
                                                    {item.title}
                                                </h3>
                                                <div
                                                    className="flex items-center min-w-[375px]:items-end gap-2 my-2 sm:my-0">
                                                    <img
                                                        src={`https://ishragh.ir/${item.ceo.avatar}`}
                                                        alt={item.title}

                                                        className="h-[30px] w-[30px] shrink-0 rounded-full object-cover"
                                                    />
                                                    <div
                                                        className="flex items-center min-w-0 gap-2 my-2 sm:my-0">


                                                        <div className="min-w-0">
                                                            <h4 className="text-[12px] text-[#707070]">
                                                                مدیرعامل
                                                            </h4>

                                                            <div
                                                                className="text-[14px] text-[#373F47]">
                                                                {item.ceo.name || "نامشخص"}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>


                                            </div>


                                        </div>
                                        <div className="">
                                            <h6
                                                className="text-[12px] text-[#707070]   ">
                                                وضعیت تیم
                                            </h6>

                                            <div className="flex flex-wrap gap-2 mt-2">
                                                    <span
                                                        className="rounded-[4px]   bg-white px-2 text-[11px]   p-[3px_8px] rounded-[12px]"
                                                        style={{backgroundColor: theme.bg, color: theme.color}}
                                                    >
                                                                                {item.team_cooperation.title}
                                                                            </span>
                                            </div>
                                        </div>
                                    </div>


                                </div>


                            </div>
                        )
                    })}
                </div>
                <button className={''}>
                    نمایش بیشتر
                </button>
            </div>


        </div>
    );
}

export default TeamTeam;
