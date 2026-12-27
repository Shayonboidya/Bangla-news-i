import { Inews } from '@/Type';
import Image from 'next/image';
import Link from 'next/link';

const NewsCardPage = ({ news }: { news: Inews }) => {
    return (
            <Link href={`/news/${news.id}`}>
                <div className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">

                    {/* News Image */}
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-base-300">

                        {news.imageUrl ? (
                            <Image
                                src={news.imageUrl}
                                alt={news.imageAlt || news.title || "News image"}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-sm text-base-content/50">
                                No Image Available
                            </div>
                        )}

                        {/* Image Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                        {/* Category Badge */}
                        <span className="absolute left-3 top-3 rounded-md bg-primary px-3 py-1 text-xs font-bold text-primary-content shadow-md">
                            {news.category}
                        </span>
                    </div>

                    {/* News Content */}
                    <div className="flex flex-1 flex-col p-4">

                        {/* Date */}
                        {news.firstPublished && (
                            <div className="mb-3 flex items-center gap-2 text-xs text-base-content/50">
                                <span>📅</span>
                                <span>{news.firstPublished}</span>
                            </div>
                        )}

                        {/* Title */}
                        <h2 className="line-clamp-3 text-base font-bold leading-relaxed text-base-content transition-colors group-hover:text-primary sm:text-lg">
                            {news.title}
                        </h2>

                        {/* Description */}
                        {news.description && (
                            <p className="mt-2 line-clamp-3 text-sm leading-6 text-base-content/65">
                                {news.description}
                            </p>
                        )}

                        {/* Read More */}
                        <div className="mt-auto flex items-center justify-between border-t border-base-300 pt-3 mt-4">

                            <span className="text-sm font-semibold text-primary">
                                বিস্তারিত পড়ুন
                            </span>

                            <span className="text-lg text-primary transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>

                        </div>

                    </div>
                </div>
            </Link>
    );
};

export default NewsCardPage;