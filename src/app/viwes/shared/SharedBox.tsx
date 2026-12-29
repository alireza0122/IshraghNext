type SharedBoxProps = {
    title: string;
};

export default function SharedBox({ title }: SharedBoxProps) {
    return (
        <div className="container mx-auto mb-2 px-3">
            <div className="group relative isolate flex w-fit cursor-pointer">
                <h3 className="m-0 flex p-0 text-[22px] font-bold leading-[1.2] text-[#1a1b27] group-hover:text-[#195675] min-[992px]:text-[28px]">
                    {title}
                </h3>

                <div
                    aria-hidden="true"
                    className="absolute -right-2.5 top-1/2 -z-10 h-5 w-5 rounded-[50%] bg-[#F9D325] transition-all duration-500 group-hover:right-0 group-hover:h-[13px] group-hover:w-full group-hover:rounded-[16px]"
                />
            </div>
        </div>
    );
}