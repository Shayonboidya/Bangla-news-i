
import Link from 'next/link';
import React, { Suspense } from 'react';
import MarqueeText from 'react-marquee-text';
import 'react-marquee-text/dist/styles.css';

interface IMarqueeData {
    id: string;
    title: string;
    description: string;
    link: string;
    imageUrl: string;
    imageAlt: string;
    category: string;
    type: string;
    isLive: boolean;
    firstPublished: null;
    lastPublished: null;
    source: string;
}

const MarqueePage = async () => {
    const res = await fetch(
        'https://news-api-v2.vercel.app/api/news',
        {
            next: { revalidate: 300 },
        }
    );

    if (!res.ok) {
        throw new Error('Failed to fetch latest news');
    }

    const data = await res.json();
    const marqueeData: IMarqueeData[] = data.data;

    return (
        <Suspense
            fallback={
                <div className="mt-5 h-12 animate-pulse rounded-lg bg-gray-200" />
            }
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-5">

                <div className="flex items-stretch overflow-hidden rounded-lg border border-red-200 bg-white shadow-sm">

                    {/* Latest News Badge */}
                    <div className="relative z-10 flex shrink-0 items-center gap-2 bg-red-600 px-3 sm:px-5 py-3 text-white">

                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white"></span>
                        </span>

                        <span className="text-sm sm:text-base font-bold whitespace-nowrap">
                            সর্বশেষ সংবাদ
                        </span>
                    </div>

                    {/* Marquee Headlines */}
                    <div className="flex min-w-0 flex-1 items-center bg-red-50 text-gray-800">

                        <MarqueeText
                            className="py-3"
                            direction="right"
                            duration={25}
                        >
                            {marqueeData.map((news) => (
                                <Link
                                    href={`/news/${news.id}`}
                                    key={news.id}
                                    className="inline-flex items-center gap-3 px-2 text-sm sm:text-base font-medium transition-colors hover:text-red-600"
                                >
                                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500"></span>

                                    <span className="whitespace-nowrap">
                                        {news.title}
                                    </span>

                                    <span className="mx-1 text-red-300">
                                        |
                                    </span>
                                </Link>
                            ))}
                        </MarqueeText>

                    </div>
                </div>

            </div>
        </Suspense>
    );
};

export default MarqueePage;
