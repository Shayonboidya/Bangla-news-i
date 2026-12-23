
"use client";

import { Inews } from '@/Type';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export const MainNewsSection = ({ news }: { news: Inews }) => {
    return (
        <Link href={`/news/${news.id}`}>
            <div className="group w-full overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-md transition-all duration-300 hover:shadow-xl">

                {/* News Image */}
                <div className="relative overflow-hidden bg-base-300">
                    {news.imageUrl ? (
                        <Image
                            src={news.imageUrl}
                            alt={news.imageAlt || news.title || "News image"}
                            width={900}
                            height={550}
                            className="h-64 sm:h-80 lg:h-[380px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-64 sm:h-80 lg:h-[380px] w-full items-center justify-center text-base-content/50">
                            No Image Available
                        </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    {/* Featured Badge */}
                    <span className="absolute left-4 top-4 rounded-md bg-primary px-3 py-1.5 text-xs font-bold text-primary-content shadow-lg">
                        প্রধান খবর
                    </span>
                </div>

                {/* News Content */}
                <div className="space-y-3 p-4 sm:p-6">

                    {/* Date */}
                    {news.firstPublished && (
                        <div className="flex items-center gap-2 text-xs text-base-content/50">
                            <span>📅</span>
                            <span>{news.firstPublished}</span>
                        </div>
                    )}

                    {/* Title */}
                    <h2 className="text-xl font-bold leading-relaxed text-base-content transition-colors group-hover:text-primary sm:text-2xl">
                        {news.title}
                    </h2>

                    {/* Description */}
                    {news.description && (
                        <p className="line-clamp-3 text-sm leading-7 text-base-content/70 sm:text-base">
                            {news.description}
                        </p>
                    )}

                    {/* Read More */}
                    <div className="flex items-center justify-between border-t border-base-300 pt-3">
                        <span className="text-sm font-semibold text-primary">
                            বিস্তারিত পড়ুন
                        </span>
                        <span className="text-lg text-primary transition-transform group-hover:translate-x-1">
                            →
                        </span>
                    </div>

                </div>
            </div>
        </Link>

    );
};

const MainNewsPage = ({ newses }: { newses: Inews[] }) => {

    const [selectedNews, setSelectedNews] = useState(newses[0]);

    const others = newses.filter(
        news => news !== selectedNews
    );

    if (!selectedNews) {
        return <p>No news available.</p>;
    }

    return (

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

            {/* Main Featured News */}
            <div className="lg:col-span-3">
                <div className="relative h-full min-h-[350px] overflow-hidden rounded-2xl">
                    <MainNewsSection news={selectedNews} />
                </div>
            </div>

            {/* Other News */}
            <div className="lg:col-span-2 flex flex-col gap-3">

                {others.slice(0, 4).map((news, idx) => (
                    <button
                        key={idx}
                        onClick={() => setSelectedNews(news)}
                        className="group relative flex w-full items-center gap-3
                rounded-xl border border-base-300 bg-base-100 p-3
                text-left transition-all duration-300
                hover:border-primary hover:bg-base-200
                hover:shadow-md"
                    >
                        {/* Thumbnail */}
                        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-base-300 sm:h-24 sm:w-28">
                            {news.imageUrl ? (
                                <Image
                                    src={news.imageUrl}
                                    alt={news.imageAlt || news.title || "News"}
                                    fill
                                    sizes="(max-width: 640px) 96px, 112px"
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-xs text-base-content/50">
                                    No Image
                                </div>
                            )}
                        </div>

                        {/* News Details */}
                        <div className="min-w-0 flex-1 space-y-2">

                            <div className="flex items-center gap-2">
                                <span className="rounded-md bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary">
                                    প্রধান খবর
                                </span>
                            </div>

                            <h3 className="line-clamp-3 text-sm font-semibold leading-relaxed text-base-content transition-colors group-hover:text-primary sm:text-base">
                                {news.title}
                            </h3>

                            {news.firstPublished && (
                                <p className="text-xs text-base-content/50">
                                    {news.firstPublished}
                                </p>
                            )}

                        </div>
                    </button>
                ))}

            </div>
        </div>

    );
};

export default MainNewsPage;
