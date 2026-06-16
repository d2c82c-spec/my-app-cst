"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
    {
        name: "Inicio",
        href: "/home"
    },
    {
        name: "Desarrollo web",
        href: "/developer"
    },
    {
        name: "Contacto",
        href: "/contact"
    },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="flex gap-2 p-4 bg-zinc-900">
            {menu.map((item) => {
                const active = pathname === item.href;

                return (
                    <Link
                        key={item.href}
                        href={active ? "#" : item.href}
                        aria-current={active ? "page" : undefined}
                        className={`
              rounded-lg px-4 py-2 text-sm font-medium transition
              ${active
                                ? "bg-white text-black dark:bg-zinc-100 dark:text-black cursor-default"
                                : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
                            }
            `}
                    >
                        {item.name}
                    </Link>
                );
            })}
        </nav>
    );
}