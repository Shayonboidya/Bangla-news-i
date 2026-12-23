"use client";

import { INav } from '@/Type';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavLinksButton = ({ navsData }: { navsData: INav[] }) => {
    const pathname = usePathname();
    
    return (
        <div>
            <div className="flex items-center justify-center gap-1 sm:gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide w-full">

                {/* Home Link */}
                <Link
                    href="/"
                    className={`shrink-0 px-4 py-2 rounded-full text-sm sm:text-base font-semibold transition-all duration-200 ${pathname === "/"
                            ? "text-white bg-red-600"
                            : "text-gray-700 hover:text-red-600 hover:bg-red-50"
                        }`}
                >
                    হোম
                </Link>

                {/* Category Links */}
                {navsData.map((nav) => {
                    const href = `/cetegory/${nav.slug}`;
                    const isActive = pathname === href;

                    return (
                        <Link
                            href={href}
                            key={nav.slug}
                            className={`shrink-0 px-3 sm:px-4 py-2 rounded-full text-sm sm:text-base font-medium transition-all duration-200 ${isActive
                                    ? "text-white bg-red-600"
                                    : "text-gray-700 hover:text-red-600 hover:bg-red-50"
                                }`}
                        >
                            {nav.title}
                        </Link>
                    );
                })}

            </div>
        </div>
    );
};

export default NavLinksButton;