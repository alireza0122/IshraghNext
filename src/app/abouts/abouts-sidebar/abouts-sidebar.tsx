"use client";

import { useEffect, useState } from "react";

type MenuPustype = {
    title: string;
    id: number;
    anchor: string;
};

type AboutsMenuProps = {
    AboutSidebarMenuPus: MenuPustype[];
};

function AboutsSidebar({ AboutSidebarMenuPus }: AboutsMenuProps) {
    const [active, setActive] = useState<number>(
        AboutSidebarMenuPus[0]?.id ?? 0
    );

    useEffect(() => {
        const onScroll = () => {
            const atEnd =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;

            const current = [...AboutSidebarMenuPus]
                .reverse()
                .find((item) => {
                    const el = document.getElementById(
                        item.anchor.replace(/^#/, "")
                    );

                    return (
                        el &&
                        el.getBoundingClientRect().top <= 101
                    );
                });

            setActive(
                atEnd
                    ? AboutSidebarMenuPus.at(-1)?.id ?? 0
                    : current?.id ?? AboutSidebarMenuPus[0]?.id ?? 0
            );
        };

        onScroll();

        window.addEventListener("scroll", onScroll, {
            passive: true,
        });

        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [AboutSidebarMenuPus]);

    return (
        <nav className="md:sticky md:top-[20%]">
            <ul className="flex gap-5 overflow-x-auto md:block">
                {AboutSidebarMenuPus.map((item, index) => (
                    <li
                        key={item?.id || index}
                        className="shrink-0 md:my-5"
                    >
                        <a
                            href={item.anchor}
                            onClick={() => setActive(item.id)}
                            aria-current={
                                active === item.id ? "location" : undefined
                            }
                            className={`
                                relative inline-block pb-1 ps-2
                                transition-all duration-300
                                after:absolute after:right-0
                                after:top-0 after:h-0
                                after:w-[3px] after:rounded-full
                                after:bg-[#27BDBC]
                                after:transition-all after:duration-300
                                hover:-translate-x-1
                                hover:text-[#27BDBC]
                                hover:after:h-full
                                ${
                                active === item.id
                                    ? "font-bold text-[#27BDBC] after:h-full"
                                    : "after:h-0"
                            }
                            `}
                        >
                            {item.title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default AboutsSidebar;
