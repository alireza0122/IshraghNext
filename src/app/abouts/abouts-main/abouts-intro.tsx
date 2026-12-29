import React from 'react';
import SharedBox from "@/src/app/viwes/shared/SharedBox";
import Image from "next/image";

function AboutsIntro() {
    return (
        <div>
            <SharedBox title={'آشنایی با خانه خلاق'}/>
            <h1 className={'text-[#333333] text-[18px] font-[700] '}>
                مأموریت: طراحی، توسعه و کاربست فناوری‌های فرهنگی
            </h1>
            <p>
                در خانه خلاق و نوآوری اشراق، ایده‌های خلاق و نوآورانه که قابلیت ترویج ارزش‌های فرهنگی به صورت تاب‌آور را
                داشته باشند پذیرش شده و از طریق حمایت‌های آموزشی، مشاوره‌ای، امکاناتی و مادی شرایطی فراهم می؜آید که
                ایده‌ها به بلوغ رسیده و بتوانند در قامت یک خدمت یا محصول فرهنگی در گستره‌ی جامعه‌ی اسلامی زمینه‌ساز نشر
                و توسعه ارزش‌های فرهنگی و دینی بشوند. این مرکز در زمینه‌ توسعه توانِ ایده؜پردازان و فناوران فرهنگی،
                کوشش‌های متعددی خواهد داشت و با در اختیار گذاشتن برخی امکانات و مشاوره و آموزش و ایجاد ارتباط و تعاملات
                اداری و حقوقی، رشد فناوران فرهنگی را فراهم خواهد آورد.
            </p>

            <div className="flex gap-4 mt-4">
                <Image src={'/img/abouttt1212.jpg'} alt={'scs'} width={500} height={500} />
                <Image src={'/img/about134679852.jpg'} alt={'scs'} width={500} height={500} />
                <Image src={'/img/test-about132456.jpg'} alt={'scs'} width={500} height={500} />
            </div>

        </div>
    );
}

export default AboutsIntro;
