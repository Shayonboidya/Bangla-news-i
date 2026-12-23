import { Inews } from "@/Type";
import Link from "next/link";


const MostReadNewsPage = async () => {
    const res = await fetch("https://news-api-v2.vercel.app/api/news/most-read");
    if (!res.ok) {
        throw new Error(`HTTP Error: ${res.status}`);
    }

    const data = await res.json();
    const mostReadNewses: Inews[] = data.data;

    // console.log("most read data: ", mostReadNewses);


    return (
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

            {/* Header */}
            <div className="bg-red-700 px-4 py-3">
                <h2 className="text-white text-lg font-bold flex items-center gap-2">
                    সর্বাধিক পঠিত
                </h2>
            </div>

            {/* News List */}
            <div className="divide-y divide-gray-100 px-4">

                {mostReadNewses.map((mostReadNews, idx) => (
                    <div
                        key={mostReadNews.id || idx}
                        className="flex items-start gap-3 py-4 group cursor-pointer"
                    >
                        <Link href={`/news/${mostReadNews.id}`}>
                            {/* Number */}
                            <span className="text-2xl font-extrabold text-gray-300 group-hover:text-red-700 transition-colors min-w-8">
                                {String(idx + 1).padStart(2, "0")}
                            </span>

                            {/* Title */}

                            <h3
                                // onClick={() => <NewsCardPage news={mostReadNews}></NewsCardPage>}
                                className="text-sm sm:text-base font-medium text-gray-800 leading-6 group-hover:text-red-700 transition-colors">
                                {mostReadNews.title}
                            </h3>
                        </Link>
                    </div>
                ))}

            </div>
        </div>
    );
};

export default MostReadNewsPage;