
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
        <div className="grid grid-cols-3 mt-5 gap-3">
            {/* News section */}
            <div className="col-span-2">
                <MainNewsPage newses={mainNews[0].articles} />

                {/* other news */}

                <div className="space-y-10">
                    {othersNews.map((otherNews: IOthersNews, idx) => (
                        <section
                            key={idx}
                            className="space-y-5"
                        >

                            {/* Category Heading */}
                            <div className="flex items-center justify-between border-b-2 border-base-300 pb-3">

                                <div className="flex items-center gap-3">
                                    <div className="h-7 w-1.5 rounded-full bg-primary"></div>

                                    <h2 className="text-lg font-bold text-base-content sm:text-xl lg:text-2xl">
                                        {otherNews.title}
                                    </h2>
                                </div>

                                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                    {otherNews.articles.length} টি খবর
                                </span>

                            </div>

                            {/* News Cards */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">

                                {otherNews.articles.map((news: Inews, idx: number) => (
                                    <div
                                        key={idx}
                                        className="min-w-0 transition-all duration-300 hover:-translate-y-1"
                                    >
                                        <NewsCardPage news={news} />
                                    </div>
                                ))}

                            </div>

                        </section>
                    ))}

                </div>
            </div>

            {/* Most read section */}
            <div className="col-span-1">
                <MostReadNewsPage></MostReadNewsPage>
            </div>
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
