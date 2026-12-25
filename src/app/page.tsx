
import MainNewsPage from "@/Components/MainNews";
import MostReadNewsPage from "@/Components/MostReadNews";
import NewsCardPage from "@/Components/NewsCard";
import { Inews, IOthersNews } from "@/Type";
import { Suspense } from "react";

async function NewsSection() {
    const res = await fetch(
        "https://news-api-v2.vercel.app/api/news/sections"
    );

    const data = await res.json();
    const mainNews = data.data;

    // console.log(mainNews);
    const othersNews: IOthersNews[] = mainNews.slice(1);
    // console.log(othersNews);

    return (

        <div className="container mx-auto p-2 mt-4 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3">

            {/* News Section */}
            <div className="min-w-0 lg:col-span-2 space-y-8">

                <MainNewsPage newses={mainNews[0].articles} />

                {/* Other News */}
                <div className="space-y-8 lg:space-y-10">

                    {othersNews.map((otherNews: IOthersNews, idx) => (
                        <section
                            key={idx}
                            className="min-w-0 space-y-4 sm:space-y-5"
                        >

                            {/* Category Heading */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-base-300 pb-3">

                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="h-7 w-1.5 shrink-0 rounded-full bg-primary" />

                                    <h2 className="text-lg font-bold text-base-content sm:text-xl lg:text-2xl">
                                        {otherNews.title}
                                    </h2>
                                </div>

                                <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                    {otherNews.articles.length} টি খবর
                                </span>

                            </div>

                            {/* News Cards */}
                            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                                {otherNews.articles.map((news: Inews, idx: number) => (
                                    <div
                                        key={idx}
                                        className="min-w-0 transition-transform duration-300 hover:-translate-y-1"
                                    >
                                        <NewsCardPage news={news} />
                                    </div>
                                ))}

                            </div>

                        </section>
                    ))}

                </div>
            </div>

            {/* Most Read Section */}
            <aside className="min-w-0 lg:col-span-1">
                <MostReadNewsPage />
            </aside>

        </div>

    );
}

export default function Home() {
    return (
        <div>

            <Suspense fallback={<p>Loading...</p>}>
                <NewsSection />
            </Suspense>
        </div>
    );
}
