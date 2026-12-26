import NewsCardPage from '@/Components/NewsCard';
import { Inews } from '@/Type';
import { notFound } from 'next/navigation';
import React, { Suspense } from 'react';

export const CetegortContant = async ({ params }: { params: Promise<{ cetegoryId: string }> }) => {
    const { cetegoryId } = await params;

    const res = await fetch(`https://news-api-v2.vercel.app/api/category/${cetegoryId}`);

    const data = await res.json();

    const newses: Inews[] = data.data;

    if(!newses){
        return notFound();
    }

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

            {/* Section Header */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-3">
                {data.title}
            </h2>

            {/* News Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
                {newses.map((news, idx) => (
                    <NewsCardPage
                        key={news.id || idx}
                        news={news}
                    />
                ))}
            </div>

        </div>
    );
};


const CetegortPage = ({ params }: { params: Promise<{ cetegoryId: string }> })=>{

    return (
        <Suspense fallback={<p>loading...</p>}>
            <CetegortContant params={params}></CetegortContant>
        </Suspense>
    );
}
export default CetegortPage;