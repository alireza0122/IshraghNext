"use client"
import React from 'react';
import Image from "next/image";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleLeft} from "@fortawesome/free-solid-svg-icons";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/css";

// type DalItem = {
//     id: number;
//     title: string;
//     logo: string;
//     color: string;
//     type: string;
//     person: {
//         name: string;
//         position: string;
//         image: string;
//     };
//
//     activityLevel: string;
//
//     categories: string[];
//
//     number: string;
//     numberValue: string;
//
//     bgCategory: string;
// };
//
//
// const daldata: DalItem[] = [
//     {
//         id: 1,
//         title: 'فیتشو',
//         logo: '/img/zpepVu0iBb921nMY9bH9PqiAl3rUk5SWgJudaxA7.jfif',
//
//         person: {
//             name: 'طاهره جعفرزاده',
//             position: 'مدیرعامل',
//             image: '/img/UL8EFy7mu5xvBGboSvnWvstLI70LESxIESi6qUl7.jfif',
//         },
//         type: 'تیم ایده',
//         activityLevel: 'سطح فعالیت',
//
//         categories: ['MP'],
//
//         number: '۱/۴',
//         color: '#f57f30',
//         bgCategory: '#F3E4D8',
//         numberValue: '1',
//     },
//     {
//         id: 2,
//         title: 'مدرسه کارآمد',
//         logo: '/img/VOO9HXQodiJHn5BToONnojEzRJVTlAIqImVZFSsM.jpg',
//
//         person: {
//             name: 'سید مهدی روحبخش',
//             position: 'مدیرعامل',
//             image: '/img/hU5FD7IeOFoiE1MNUfaJ5yYGm7oVo3VLJFa7RVpf.png',
//         },
//         type: 'تیم ایده',
//         activityLevel: 'سطح فعالیت',
//
//         categories: ['Ideas', 'BM'],
//
//         number: '۱/۴',
//         color: '#f57f30',
//         bgCategory: '#F3E4D8',
//         numberValue: '1',
//     },
//     {
//         id: 3,
//         title: 'آکادمی اسکرین شات',
//         logo: '/img/2xpeV5JhEdFUTHVRXryOUntblks63WSt92OOr2b1.png',
//
//         person: {
//             name: ' مصطفی حیدری',
//             position: 'مدیرعامل',
//             image: '/img/hU5FD7IeOFoiE1MNUfaJ5yYGm7oVo3VLJFa7RVpf.png',
//         },
//         type: 'تیم ایده',
//         activityLevel: 'سطح فعالیت',
//
//         categories: ['Ideas', 'BM'],
//
//         number: '2/۴',
//         color: '#c41321',
//         bgCategory: '#f9e7e8',
//         numberValue: '2',
//     },
//     {
//         id: 1,
//         title: 'کارنوج',
//         logo: '/img/1edqKAEaUpkIRYOFtUdBBZe8lslAeKyBKch8jFhI.png',
//
//         person: {
//             name: 'سید احمد رضوی‌نژاد',
//             position: 'مدیرعامل',
//             image: '/img/hU5FD7IeOFoiE1MNUfaJ5yYGm7oVo3VLJFa7RVpf.png',
//         },
//         type: 'تیم ایده',
//         activityLevel: 'سطح فعالیت',
//
//         categories: ['Ideas', 'BM'],
//
//         number: '3/۴',
//         color: '#c41321',
//         bgCategory: '#f9e7e8',
//         numberValue: '3',
//     },
// ];
//


interface DalDatapustype {
    DalDatapus?: DalDatapus[] | null;
    total?: number | null;
}

type DalDatapus = {
    id: string;
    real_id: number;
    title: string;
    thump: string;
    central_id: number;
    team_type_id: number;
    is_company: number;
    ideas_count: number;
    progress: Label;
    ceo: {
        id: number;
        name: string;
        avatar: string;
    };
    activation_levels: Activation[];
    top_idea: TopIdea;
};

type Label = {
    total: number;
    step: number;
    label: string;
};


type Activation = {
    id: number;
    key: string;
    title: string;
};

type TopIdea = {
    id: number;
    title: string;
    trl: number;
    mrl: number;
    idea_type_id: number;
    idea_type: {
        id: number;
        title: string;
    };
    activation_categories_id: number;
    category: Category;
};


type Category = {
    id: number;
    title: string;
    icon_white_black: string;
};

// COLOR TO SLIDE
type IdeaTypeColor = {
    color: string;
    bg: string;
    dark: string;
};
const IDEA_TYPE_COLORS: Record<number, IdeaTypeColor> = {
    2: {color: '#f57f30', bg: '#F3E4D8', dark: '#b85a17'}, // تیم ایده
    3: {color: '#3C42A0', bg: '#E4E5F4', dark: '#262a6b'}, // گروه کارآفرین
    5: {color: '#01AFBA', bg: '#DDF3F5', dark: '#017880'}, // شرکت خلاق
};
const DEFAULT_IDEA_COLOR: IdeaTypeColor = {
    color: '#707070',
    bg: '#EFEFEF',
    dark: '#4a4a4a',
};
const getIdeaColor = (ideaTypeId?: number): IdeaTypeColor =>
    (ideaTypeId && IDEA_TYPE_COLORS[ideaTypeId]) || DEFAULT_IDEA_COLOR;

function HomeEscapeDal({DalDatapus = []}: DalDatapustype) {
    console.log(DalDatapus)
    return (
        <div>
            <div className={'bg-[#fafafa] py-4  '}>
                <div className={'@container-normal lg:container  mx-auto  xl:px-28'}>
                    <div className="grid grid-cols-12  items-center md:gap-10 lg:gap-4 lg:gap-0 ">
                        <div className="col-span-12 lg:col-span-4">
                            <div className="flex flex-col items-center justify-center gap-2">
                                <div className="flex flex-col items-center justify-center gap-2">
                                    <Image className={' w-[90px] xl:w-[85px] xl:h-[89px] xxl:w-[149px] '}
                                           src={'/img/3dal-logo-unlabel (3).svg'}
                                           alt={'4sogh-logo-unlabel (2).svg'}
                                           width={500} height={500}/>

                                    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="21" viewBox="0 0 100 21"
                                         fill="none">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                              d="M99.0272 8.90725L96.3 9.92896V14.8541C96.3 15.7186 95.9823 16.557 95.3998 17.1857C94.8702 17.7621 94.1288 18.1026 93.3345 18.1026H91.3487C90.5543 18.1026 89.813 17.7621 89.2834 17.1857C88.7009 16.557 88.3831 15.7186 88.3831 14.8803V8.98584L85.6559 10.0076V10.4791V14.9065C85.6559 15.7448 85.3382 16.5832 84.7557 17.2119C84.2261 17.7883 83.4847 18.1288 82.6904 18.1288H80.7046C79.9102 18.1288 79.1688 17.7883 78.6393 17.2119C78.0568 16.5832 77.739 15.7448 77.739 14.9065V9.11683L75.0118 10.1385V14.9065C75.0118 15.771 74.6941 16.5832 74.1116 17.2119C73.582 17.7883 72.8406 18.1288 72.0463 18.1288H70.0605C69.2661 18.1288 68.5247 17.7883 67.9952 17.2119C67.3862 16.5832 67.0949 15.7448 67.0949 14.8803V14.7493V9.87656C67.0949 8.3309 66.5124 6.83763 65.4533 5.71113C64.3942 4.58463 62.9644 3.92969 61.4022 3.92969H56.8745C56.7156 3.92969 56.5832 3.92969 56.4244 3.95589L51.3671 8.38329C51.2347 8.88105 51.1817 9.37881 51.1817 9.87656V14.8541C51.1817 16.3998 51.7642 17.8931 52.8234 19.0196C53.8825 20.1461 55.3123 20.801 56.8745 20.801H61.2433L60.2107 18.1026H56.8745C56.0801 18.1026 55.3388 17.7621 54.8092 17.1857C54.2267 16.557 53.909 15.7186 53.909 14.8541V9.87656C53.909 9.01204 54.2267 8.17371 54.8092 7.54497C55.3388 6.96862 56.0801 6.62805 56.8745 6.62805H61.4022C62.1965 6.62805 62.9379 6.96862 63.4675 7.54497C64.05 8.17371 64.3677 9.01204 64.3677 9.87656V10.4529V14.8541C64.3677 16.3998 64.9502 17.8931 66.0093 19.0196C67.0685 20.1461 68.4983 20.801 70.0605 20.801H72.0463C73.5291 20.801 74.9059 20.1984 75.965 19.1505L76.3887 18.7314L76.8123 19.1505C77.845 20.1984 79.2483 20.801 80.731 20.801H82.7169C84.1996 20.801 85.5765 20.1984 86.6356 19.1505L87.0592 18.7314L87.4829 19.1505C88.5155 20.1984 89.9189 20.801 91.4016 20.801H93.3875C94.9497 20.801 96.3795 20.1461 97.4386 19.0196C98.4977 17.8931 99.0802 16.3998 99.0802 14.8541V8.90725H99.0272Z"
                                              fill="#3C42A0"></path>
                                        <path fillRule="evenodd" clipRule="evenodd"
                                              d="M38.1544 3.92969L37.1218 6.62805H41.7025C42.5762 6.62805 43.397 6.96862 44.0325 7.59736C44.6415 8.19991 45.0122 9.03824 45.0122 9.90276V14.8803C45.0122 15.7448 44.668 16.557 44.0325 17.1857C43.4235 17.7883 42.5762 18.155 41.7025 18.155H37.7572L36.7246 20.8534H41.7025C43.2911 20.8534 44.8268 20.2246 45.9389 19.0981C47.0775 17.9716 47.7129 16.4784 47.7129 14.9065V9.92896C47.7129 9.4312 47.66 8.90725 47.5276 8.43569L42.5233 4.03448C42.2585 4.00828 41.9937 3.98208 41.7025 3.98208H38.1544V3.92969Z"
                                              fill="#3C42A0"></path>
                                        <path fillRule="evenodd" clipRule="evenodd"
                                              d="M30.6612 1.02171V14.8541C30.6612 15.7186 30.317 16.5307 29.6815 17.1595C29.2049 17.631 28.5959 17.9454 27.9604 18.0764V20.801C29.3373 20.67 30.6347 20.0674 31.6144 19.0719C32.7529 17.9454 33.3884 16.4521 33.3884 14.8803V0"
                                              fill="#3C42A0"></path>
                                        <path fillRule="evenodd" clipRule="evenodd"
                                              d="M21.8972 1.02171V14.8541C21.8972 15.7186 21.553 16.5307 20.9175 17.1595C20.3085 17.762 19.4612 18.1288 18.5875 18.1288H6.01048C5.13671 18.1288 4.31589 17.7882 3.68042 17.1595C3.07143 16.5569 2.70074 15.7186 2.70074 14.8541V9.87653C2.70074 9.012 3.04496 8.19987 3.68042 7.57113C4.28942 6.96858 5.13671 6.60182 6.01048 6.60182H10.2734V3.92965H6.01048C5.7457 3.92965 5.48092 3.95585 5.18966 3.98205L0.185345 8.35706C0.0529558 8.85482 0 9.35257 0 9.87653V14.8541C0 16.4259 0.635469 17.9454 1.77402 19.0457C2.91257 20.1722 4.42181 20.801 6.01048 20.801H18.5875C20.1761 20.801 21.7119 20.1722 22.8239 19.0457C23.9625 17.9192 24.5979 16.4259 24.5979 14.8541V0"
                                              fill="#3C42A0"></path>
                                    </svg>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="99" height="18" viewBox="0 0 99 18"
                                         fill="none">
                                        <path d="M79.3463 1.72827H74.8921V3.28372H79.3463V1.72827Z"
                                              fill="#3C42A0"></path>
                                        <path
                                            d="M94.1066 0.518486L92.4471 0.0432129V1.98751H89.6523V3.54296H94.1066V0.518486Z"
                                            fill="#3C42A0"></path>
                                        <path
                                            d="M0 9.15982C0 11.4066 1.87776 13.2213 4.10487 13.2213C6.37565 13.2213 8.20975 11.4066 8.20975 9.15982V5.09839H4.10487C1.87776 5.09839 0 6.95628 0 9.15982ZM6.41932 9.15982C6.41932 10.4128 5.41494 11.4498 4.14854 11.4498C2.88214 11.4498 1.83409 10.456 1.83409 9.15982C1.83409 7.90683 2.88214 6.91307 4.14854 6.91307H6.41932V9.15982Z"
                                            fill="#3C42A0"></path>
                                        <path d="M21.616 1.64185H19.7383V3.2837H21.616V1.64185Z" fill="#3C42A0"></path>
                                        <path
                                            d="M96.3772 5.96253V9.67831C96.3772 10.6721 95.5912 11.4498 94.5868 11.4498C93.6261 11.4498 92.7964 10.6721 92.7964 9.67831V6.17857H90.9623V9.67831C90.9623 10.6721 90.1762 11.4498 89.1718 11.4498C88.2111 11.4498 87.3814 10.6721 87.3814 9.67831V6.17857H85.591V9.20304C85.591 10.456 84.5429 11.493 83.2765 11.493H81.5735C80.3071 11.493 79.259 10.4992 79.259 9.20304V5.48726L77.4686 5.91933V9.20304C77.4686 10.456 76.4642 11.493 75.1978 11.493H73.4947C72.2283 11.493 71.1803 10.4992 71.1803 9.20304V0L69.3462 0.475277V9.15983C69.3462 11.4066 71.1803 13.2213 73.4511 13.2213H75.1105C76.4205 13.2213 77.5996 12.5732 78.2983 11.6226C78.997 12.5732 80.1761 13.2213 81.4861 13.2213H83.1892C84.4119 13.2213 85.5473 12.6596 86.2897 11.7954C86.8137 12.4868 87.9928 13.2213 89.0845 13.2213C90.1762 13.2213 91.1806 12.7028 91.792 11.9683C92.4033 12.6164 93.4514 13.2213 94.4558 13.2213C96.4645 13.2213 98.0803 11.6226 98.0803 9.63511V5.53047L96.3772 5.96253Z"
                                            fill="#3C42A0"></path>
                                        <path
                                            d="M65.3722 9.15987C65.3722 10.4129 64.3242 11.4498 63.1014 11.4498H53.538C52.2716 11.4498 51.2672 10.4561 51.2672 9.15987V5.44409L49.4331 5.87616V9.15987C49.4331 11.4066 51.3109 13.2213 53.538 13.2213H63.1014C65.3722 13.2213 67.2063 11.4066 67.2063 9.15987V5.44409L65.3722 5.87616V9.15987Z"
                                            fill="#3C42A0"></path>
                                        <path
                                            d="M43.1011 5.09839H41.136V6.91307H43.1011C44.3675 6.91307 45.3719 7.90683 45.3719 9.15982V11.4498H40.5684V13.2645H47.206V9.20303C47.206 6.91307 45.3719 5.09839 43.1011 5.09839Z"
                                            fill="#3C42A0"></path>
                                        <path d="M59.2147 15.3816H57.3369V17.0234H59.2147V15.3816Z"
                                              fill="#3C42A0"></path>
                                        <path
                                            d="M34.8041 5.09839H25.066V6.91307H25.983C25.459 7.51796 25.1096 8.29569 25.1096 9.15982C25.1096 10.0672 25.459 10.8449 25.983 11.4498H24.0179C22.7515 11.4498 21.7471 10.456 21.7471 9.15982V5.44404L19.913 5.87611V9.15982C19.913 10.4128 18.865 11.4498 17.6423 11.4498H16.5942V9.15982C16.5942 6.91307 14.7601 5.09839 12.4893 5.09839H10.5242V6.91307H12.4893C13.7557 6.91307 14.7601 7.90683 14.7601 9.15982V11.4498H9.95654V13.2645H17.6859C18.996 13.2645 20.1314 12.6164 20.8738 11.6658C21.5725 12.6164 22.7515 13.2645 24.0616 13.2645H34.8478C37.1186 13.2645 38.9526 11.4498 38.9526 9.20303C38.909 6.95628 37.0749 5.09839 34.8041 5.09839ZM29.2145 11.4498C27.9481 11.4498 26.9437 10.456 26.9437 9.15982C26.9437 7.90683 27.9918 6.91307 29.2145 6.91307C30.4809 6.91307 31.5289 7.90683 31.5289 9.15982C31.5289 10.456 30.4809 11.4498 29.2145 11.4498ZM34.8041 11.4498H32.446C32.97 10.8881 33.3194 10.0672 33.3194 9.15982C33.3194 8.29569 32.97 7.47476 32.446 6.91307H34.8041C36.0705 6.91307 37.1186 7.90683 37.1186 9.15982C37.1186 10.456 36.0705 11.4498 34.8041 11.4498Z"
                                            fill="#3C42A0"></path>
                                    </svg>
                                </div>
                                <h1 className={'text-[#707070] mt-[18px] text-[16px] text-center'}>
                                    رشد و شتاب‌دهی فناوری‌های فرهنگی
                                </h1>
                                <div className="group flex gap-1 justify-center cursor-pointer items-center">
                                    <p className="text-[#373F47] text-[18px] font-[700]">
                                        ورود به سه‌دال
                                    </p>
                                    <div>
                                        <FontAwesomeIcon
                                            icon={faAngleLeft}
                                            className="text-[16px] group-hover:mt-1 "
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-span-12 lg:col-span-8 mt-10 lg:mt-0">
                            <div
                                className="flex  flex-col box-data bg-[linear-gradient(259.04deg,#01AFBA_0%,#5F64B1_100%)] ps-[10px] md:ps-[24px] lg:ps-[30px]  lg:ps-[30px]  lg:rounded-[20px]    gap-10 py-6 ">

                                <div className="flex justify-between items-center  md:px-[29px]">
                                    <div className="flex gap-2 align-center">
                                        <svg className="fanoos-mh-3 ml-[10px]" xmlns="http://www.w3.org/2000/svg"
                                             width="30" height="32" viewBox="0 0 30 32" fill="none">
                                            <g clipPath="url(#clip0_761_289)">
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                      d="M8.18982 18.8289V16.5488L9.34066 15.4048H11.997C12.6355 15.4048 13.2109 15.2559 13.7469 14.9033C14.1962 14.6056 14.614 14.1746 15.0081 13.5635C15.4023 14.1746 15.82 14.6134 16.2693 14.9033C16.8053 15.2559 17.3808 15.4048 18.0192 15.4048H20.6756L21.8265 16.5488V18.8289H18.0192C17.4675 18.8289 16.9709 18.7035 16.5137 18.4058C16.0486 18.1002 15.6151 17.6144 15.1973 16.8935L15.0003 16.5566L14.8032 16.8935C14.3854 17.6144 13.9598 18.1002 13.4868 18.4058C13.0296 18.7035 12.533 18.8289 11.9813 18.8289H8.18982Z"
                                                      fill="white"></path>
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                      d="M20.2264 12.8113V14.9347H18.0193C17.4675 14.9347 16.9946 14.8015 16.5768 14.5272C16.1118 14.2216 15.694 13.7437 15.2999 13.0542L15.0082 12.5449L14.7166 13.0542C14.3224 13.7437 13.9047 14.2295 13.4396 14.5272C13.0218 14.8015 12.5489 14.9347 11.9971 14.9347H9.79004V12.8113L11.0985 11.5106H12.005C13.2662 11.5106 14.2042 10.9072 15.0161 9.56738C15.828 10.9072 16.766 11.5106 18.0272 11.5106H18.9337L20.2264 12.8113Z"
                                                      fill="white"></path>
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                      d="M24.7272 27.189C24.8297 27.189 24.9164 27.1499 24.9795 27.0872C25.0425 27.0245 25.082 26.9305 25.082 26.8364C25.082 26.7346 25.0425 26.6484 24.9795 26.5857C24.9164 26.523 24.8218 26.4838 24.7272 26.4838C24.6248 26.4838 24.5381 26.523 24.475 26.5857C24.4119 26.6484 24.3725 26.7424 24.3725 26.8364C24.3725 26.9383 24.4119 27.0245 24.475 27.0872C24.5381 27.1499 24.6248 27.189 24.7272 27.189ZM23.6237 27.142C21.9526 27.1263 20.4155 27.4946 19.0519 28.192C17.6094 28.9363 16.3561 30.0646 15.3314 31.5299L15.0082 31.9922L14.685 31.5299C13.1479 29.3281 11.0906 27.8864 8.64705 27.3614C6.28231 26.8521 3.53922 27.1969 0.551771 28.5211L0 28.764V17.0891C0 14.2527 1.15872 11.2831 3.79146 8.28208C6.17196 5.57101 9.76635 2.82076 14.819 0.101861L15.0082 0L15.1974 0.101861C16.0408 0.556317 16.8448 1.01077 17.6094 1.47307C18.0429 1.73164 18.4607 1.99021 18.8706 2.24878C19.0755 2.06072 19.3514 1.94319 19.6588 1.94319C19.9741 1.94319 20.2658 2.06856 20.4707 2.28012C20.6757 2.48384 20.8097 2.77375 20.8097 3.08717C20.8097 3.40059 20.6835 3.6905 20.4707 3.89422C20.2658 4.09794 19.9741 4.23115 19.6588 4.23115C19.3435 4.23115 19.0519 4.10578 18.8469 3.89422C18.642 3.6905 18.508 3.40059 18.508 3.08717C18.508 3.04016 18.508 3.00098 18.5159 2.95397C18.0902 2.68756 17.6567 2.41332 17.2074 2.14691C16.5137 1.73164 15.7807 1.31636 15.0082 0.901077C10.1368 3.53379 6.67643 6.19001 4.38264 8.79922C1.88391 11.6435 0.788245 14.4329 0.788245 17.0891V27.5808C3.7284 26.382 6.43996 26.0921 8.81258 26.6014C11.2877 27.1342 13.3923 28.5211 15.0082 30.6445C16.0408 29.2811 17.2783 28.2233 18.6893 27.4946C20.1791 26.7267 21.8501 26.335 23.6789 26.3585C23.7341 26.2331 23.8129 26.1156 23.9153 26.0215C24.1203 25.8178 24.4119 25.6846 24.7272 25.6846C25.0425 25.6846 25.3342 25.81 25.5391 26.0215C25.7441 26.2253 25.8781 26.5152 25.8781 26.8286C25.8781 27.142 25.752 27.4319 25.5391 27.6357C25.3342 27.8394 25.0425 27.9726 24.7272 27.9726C24.4119 27.9726 24.1203 27.8472 23.9153 27.6357C23.7735 27.5024 23.671 27.3301 23.6237 27.142Z"
                                                      fill="white"></path>
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                      d="M21.0461 7.10691C21.1486 7.10691 21.2353 7.06774 21.2984 7.00505C21.3614 6.94237 21.4008 6.84834 21.4008 6.75432C21.4008 6.65246 21.3614 6.56627 21.2984 6.50358C21.2353 6.4409 21.1407 6.40172 21.0461 6.40172C20.9437 6.40172 20.8569 6.4409 20.7939 6.50358C20.7308 6.56627 20.6914 6.66029 20.6914 6.75432C20.6914 6.85618 20.7308 6.94237 20.7939 7.00505C20.8569 7.06774 20.9515 7.10691 21.0461 7.10691ZM28.5266 25.9198C28.629 25.9198 28.7157 25.8807 28.7788 25.818C28.8419 25.7553 28.8813 25.6613 28.8813 25.5672C28.8813 25.4654 28.8419 25.3792 28.7788 25.3165C28.7157 25.2538 28.6212 25.2146 28.5266 25.2146C28.4241 25.2146 28.3374 25.2538 28.2743 25.3165C28.2113 25.3792 28.1719 25.4732 28.1719 25.5672C28.1719 25.6691 28.2113 25.7553 28.2743 25.818C28.3374 25.8728 28.4241 25.9198 28.5266 25.9198ZM29.3385 26.3665C29.1335 26.5702 28.8419 26.7034 28.5266 26.7034C28.2113 26.7034 27.9196 26.578 27.7147 26.3665C27.5334 26.1862 27.4151 25.9433 27.3836 25.6769C25.1056 25.0814 22.8512 24.9796 20.7545 25.4575C18.7523 25.912 16.8842 26.8993 15.2841 28.4742L15.0082 28.7484L14.7323 28.4742C13.1321 26.8914 11.264 25.912 9.26186 25.4575C7.12572 24.9717 4.82404 25.0814 2.5066 25.7083L2.01001 25.8415V17.0893C2.01001 13.8141 3.91756 10.8601 6.49512 8.35275C9.02539 5.88458 12.2099 3.8552 14.819 2.38997L15.0082 2.28027L15.1973 2.38997C15.8043 2.73473 16.3955 3.07165 16.963 3.41641C17.5384 3.76901 18.1139 4.13728 18.6893 4.51338C19.0203 4.73277 19.3593 4.96 19.6903 5.2029C19.9426 5.38311 20.2027 5.57116 20.4549 5.75922C20.6284 5.65735 20.8254 5.60251 21.0382 5.60251C21.3535 5.60251 21.6452 5.72787 21.8501 5.93943C22.0551 6.14315 22.1891 6.43306 22.1891 6.74648C22.1891 7.0599 22.063 7.34981 21.8501 7.55353C21.6452 7.75726 21.3535 7.89046 21.0382 7.89046C20.7229 7.89046 20.4313 7.76509 20.2263 7.55353C20.0214 7.34981 19.8874 7.0599 19.8874 6.74648C19.8874 6.61328 19.9111 6.48791 19.9505 6.37038C19.7061 6.19017 19.4618 6.00995 19.2253 5.84541C18.8863 5.61034 18.5632 5.38311 18.24 5.17156C17.6882 4.80329 17.1207 4.44286 16.5452 4.09026C16.025 3.76901 15.5048 3.47126 14.9924 3.18135C12.47 4.6074 9.44316 6.55843 7.03113 8.90907C4.61122 11.2832 2.79825 14.057 2.79825 17.0893V24.8307C5.0684 24.2822 7.32278 24.2195 9.43528 24.6975C11.4611 25.1598 13.3607 26.1236 15.0082 27.6593C16.6556 26.1236 18.5474 25.1598 20.5811 24.6975C22.8039 24.1882 25.1844 24.2901 27.5728 24.9169C27.6122 24.8542 27.6595 24.7994 27.7147 24.7524C27.9196 24.5486 28.2113 24.4154 28.5266 24.4154C28.8419 24.4154 29.1335 24.5408 29.3385 24.7524C29.5434 24.9561 29.6774 25.246 29.6774 25.5594C29.6774 25.8728 29.5434 26.1627 29.3385 26.3665Z"
                                                      fill="white"></path>
                                                <path d="M15.4023 2.9541H14.614V10.1549H15.4023V2.9541Z"
                                                      fill="white"></path>
                                                <path
                                                    d="M22.1655 19.3296H18.0193C17.3572 19.3296 16.7896 19.165 16.2852 18.836C15.828 18.5382 15.4102 18.0994 15.0318 17.4961L15.0161 17.5039L15.0003 17.4961C14.6141 18.0916 14.2042 18.5304 13.747 18.836C13.2346 19.1729 12.6671 19.3296 12.0129 19.3296H7.85093L6.68433 20.4892V23.0123H11.9971C13.2662 23.0123 14.1884 22.3854 15.0082 20.9829C15.828 22.3854 16.7502 23.0123 18.0193 23.0123H23.3321V20.4892L22.1655 19.3296Z"
                                                    fill="white"></path>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_761_289">
                                                    <rect width="29.8901" height="32" fill="white"></rect>
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <h1 className={'font-[700] text-[16px] text-[#FFFFFF] '}>
                                            تیم های پذیرفته شده
                                        </h1>
                                    </div>
                                    <div className="hidden md:block">
                                        <button
                                            className={'text-[14px] text-[#FFFFFF] font-[700] border-1 border-[#FFFFFF] p-[4px_16px] rounded-[15px]'}>
                                            {/*{DalDatapus?.total}*/}
                                            151
                                        </button>
                                    </div>
                                </div>


                                <div className="min-w-0">
                                    <Swiper
                                        dir="rtl"
                                        loop={10 > 4}
                                        grabCursor
                                        slidesPerView={1.2}
                                        spaceBetween={16}
                                        breakpoints={{
                                            0: {slidesPerView: 1.2, spaceBetween: 12},
                                            640: {slidesPerView: 1.8, spaceBetween: 16},
                                            1024: {slidesPerView: 1.6, spaceBetween: 16},
                                            1280: {slidesPerView: 1.8, spaceBetween: 20},
                                            1380: {slidesPerView: 2.1, spaceBetween: 20},
                                        }}
                                        className="pb-10"
                                    >
                                        {DalDatapus?.map((item, index) => {
                                            const theme = getIdeaColor(item.top_idea?.idea_type_id);
                                            return (
                                                <SwiperSlide key={index} className="!h-auto ">
                                                    <div
                                                        className="flex   min-h-full min-w-full   gap-3  rounded-[20px] bg-white p-3">


                                                        <div
                                                            className="flex flex-col gap-2 justify-between max-w-[34px] ">
                                                            <div
                                                                className="relative  h-[40px] w-[40px] rounded-full p-[3px]"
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
                                                                        strokeDashoffset={2 * Math.PI * 15 * (1 - Number(item.progress.step) / 4)}
                                                                    />
                                                                </svg>
                                                                <span
                                                                    className="absolute inset-0 flex items-center justify-center text-[10px] font-[700]  text-white"
                                                                >
                                                                    {item.progress.label}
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
                                                                <div className="flex   justify-between   ">
                                                                    <img
                                                                        src={`https://ishragh.ir/${item.thump}`}
                                                                        alt={item.title}

                                                                        className="h-[88px] w-[88px] object-cover xl:h-[100px] xl:w-[100px] max-[376px]:block"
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


                                                                            <div className="flex flex-wrap gap-2">
                                                                                {item.activation_levels.map((cat, index) => (
                                                                                    <span
                                                                                        key={index}
                                                                                        className="rounded-[4px] border border-[#D9D9D9] bg-white px-2 text-[11px] text-[#707070] bg-red-700"
                                                                                        // style={{borderBottom: `4px solid ${item.color}`}}
                                                                                    >
                                                                                {cat.key}
                                                                            </span>))}
                                                                            </div>
                                                                        </div>

                                                                    </div>


                                                                </div>

                                                                <div
                                                                    className="flex flex-col justify-start     max-[376px]:flex-col min-w-0 flex-1   md:pt-3 order-1 max-[376px]:order-0">
                                                                    <h3
                                                                        className="text-[16px] font-[700] leading-6"
                                                                        // style={{color: item.color}}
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
                                                                    سطح فعالیت
                                                                </h6>

                                                                <div className="flex flex-wrap gap-2 mt-2">
                                                                    {item.activation_levels.map((item, index) => (
                                                                        <span
                                                                            key={index}
                                                                            className="rounded-[4px] border border-[#D9D9D9] bg-white px-2 text-[11px] text-[#707070]"
                                                                        >
                                                                        {item.key}
                                                                    </span>

                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>


                                                    </div>


                                                </SwiperSlide>
                                            )
                                        })}
                                    </Swiper>
                                </div>


                            </div>
                        </div>


                    </div>
                </div>
            </div>


        </div>
    );
}

export default HomeEscapeDal;
