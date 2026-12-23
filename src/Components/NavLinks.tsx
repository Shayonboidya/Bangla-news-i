
import { INav } from '@/Type';
import Link from 'next/link';
import React, { Suspense } from 'react';
import NavLinksButton from './NavLinksButton';


const NavLinksPage = async () => {

    const res = await fetch(
        "https://news-api-v2.vercel.app/api/categories",
        {
            next: { revalidate: 3600 },
        }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch categories");
    }

    const data = await res.json();

    const navs: INav[] = data.data;
    const navsData = navs.filter((nav) => nav.scrapable);

    return (
        <Suspense fallback={<p className="text-center py-4">Loading...</p>}>
            <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b rounded-2xl border-gray-200 shadow-sm">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="flex items-center h-14 sm:h-16">

                        {/* Navigation Links */}
                        <NavLinksButton navsData={navsData}></NavLinksButton>
                    </div>
                </div>
            </nav>
        </Suspense>
    );
};

export default NavLinksPage;
