export function TeamSkeleton({count}: { count: number }) {
    return (
        <div className="grid grid-cols-12 gap-5" aria-busy="true">
            {Array.from({length: count}, (_, i) => (
                <div key={i} className="!h-auto col-span-12  md:col-span-4">
                    <div className="flex animate-pulse gap-[14px] rounded-[20px] border border-[#D3D3D3] bg-white p-3">
                        <div className="flex flex-col gap-2  ">
                            {/*<div className="h-[36px] w-[36px] rounded-full bg-gray-100"/>*/}
                            <div className="h-[100%] w-[34px] rounded-[16px] bg-gray-200"/>
                        </div>

                        <div className="flex-1 space-y-4">
                            <div className="flex gap-3">
                                <div className="size-[100px] rounded-[12px] bg-gray-200"/>
                                <div className="flex-1 space-y-3 pt-3">
                                    <div className="h-4 w-3/4 rounded bg-gray-200"/>
                                    <div className="h-8 w-1/2 rounded bg-gray-200"/>
                                </div>
                            </div>
                            <div className="h-3 w-16 rounded bg-gray-200"/>
                            <div className="h-6 w-28 rounded-[12px] bg-gray-200"/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
