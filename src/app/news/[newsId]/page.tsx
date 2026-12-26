
import { IDetailsNewsResponse } from "@/Type";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export const NewsDetailsContant = async ({
    params,
}: {
    params: Promise<{ newsId: string }>;
}) => {
    const { newsId } = await params;

    const res = await fetch(
        `https://news-api-v2.vercel.app/api/article/${newsId}`,
        {
            next: { revalidate: 300 },
        }
    );

    if (!res.ok) {
        // throw new Error(`Failed to fetch news: ${res.status}`);
        return notFound();
    }

    const result: IDetailsNewsResponse = await res.json();

    if (!result.success || !result.data) {
        throw new Error("News data not found");
    }

    const news = result.data;

    const publishedDate = new Date(
        news.firstPublished
    ).toLocaleDateString("bn-BD", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
    return (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* News Category */}
            <div className="flex flex-wrap gap-2 mb-5">
                {news.topics.map((topic) => (
                    <span
                        key={topic.id}
                        className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm font-semibold"
                    >
                        {topic.name}
                    </span>
                ))}
            </div>

            {/* News Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-relaxed text-gray-900 mb-5">
                {news.title}
            </h1>

            {/* News Information */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 border-y border-gray-200 py-4 mb-6">

                <span>
                    <span className="font-semibold text-gray-800">
                        Source:
                    </span>{" "}
                    {news.source}
                </span>

                <span>
                    <span className="font-semibold text-gray-800">
                        Author:
                    </span>{" "}
                    {news.byline.map((author) => author.name).join(", ")}
                </span>

                <span>{publishedDate}</span>

            </div>

            {/* Featured Image */}
            <div className="mb-8">
                <Image
                    src={news.imageUrl}
                    alt={news.title}
                    height={300}
                    width={600}
                    className="w-full max-h-125 object-cover rounded-xl"
                />
            </div>

            {/* News Description */}
            <div className="mb-8">
                <p className="text-lg sm:text-xl font-medium text-gray-700 leading-9 border-l-4 border-red-700 pl-4">
                    {news.description?.blocks?.[0]?.model?.blocks?.[0]?.model?.text}
                </p>
            </div>

            {/* Full News Content */}
            <article className="space-y-6">

                {news.body.map((item, idx) => {

                    if (item.type === "image") {
                        if (!item.url) return null;

                        return (
                            <figure key={idx} className="space-y-2">
                                <Image
                                    src={item.url}
                                    alt={item.altText || news.title}
                                    height={item.height}
                                    width={item.width}
                                    className="w-full rounded-xl object-cover"
                                    loading="lazy"
                                />

                                {item.caption && (
                                    <figcaption className="text-sm text-gray-500 text-center">
                                        {item.caption}
                                    </figcaption>
                                )}
                            </figure>
                        );
                    }

                    if (item.type === "subheading") {
                        return (
                            <h2
                                key={idx}
                                className="text-xl sm:text-2xl font-bold text-gray-900 border-l-4 border-red-700 pl-3 pt-2"
                            >
                                {item.text}
                            </h2>
                        );
                    }

                    if (item.type === "text") {
                        return (
                            <p
                                key={idx}
                                className="text-base sm:text-lg text-gray-700 leading-8 whitespace-pre-line text-justify"
                            >
                                {item.text}
                            </p>
                        );
                    }

                    return null;
                })}

            </article>

            {/* News Tags */}
            {news.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-gray-200">

                    <h3 className="font-bold text-gray-900 mb-3">
                        Related Tags
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {news.tags.map((tag, idx) => (
                            <span
                                key={idx}
                                className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>

                </div>
            )}

            {/* Original Source */}
            <div className="mt-8 text-sm text-gray-500">
                Original Source:{" "}
                <Link
                    href={news.sourceUrl}
                    target="_blank"
                    className="text-red-700 font-semibold hover:underline"
                >
                    {news.source}
                </Link>
            </div>

        </main>
    );

}

const NewsDetailsPage = async ({
    params,
}: {
    params: Promise<{ newsId: string }>;
}) => {


    return (
        <Suspense
            fallback={
                <div className="max-w-5xl mx-auto px-4 py-20 text-center">
                    <p className="text-lg font-semibold text-gray-500 animate-pulse">
                        সংবাদ লোড হচ্ছে...
                    </p>
                </div>
            }
        >
            <NewsDetailsContant params={params} />
        </Suspense>
    );
};

export default NewsDetailsPage;


