
import Link from 'next/link';
import { Home, SearchX } from 'lucide-react';

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center justify-center my-4 rounded-2xl px-5 py-12 bg-base-200">
            <div className="w-full max-w-xl text-center">

                {/* 404 Illustration */}
                <div className="relative mb-8">
                    <h1 className="text-[140px] sm:text-[190px] font-black leading-none tracking-tighter text-base-300 select-none">
                        404
                    </h1>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-base-100 shadow-xl rounded-2xl p-5 border border-base-300">
                            <SearchX size={48} className="text-primary" />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                    <span className="badge badge-primary badge-outline">
                        Error 404
                    </span>

                    <h2 className="text-3xl sm:text-4xl font-bold text-base-content">
                        Page Not Found!
                    </h2>

                    <p className="text-base-content/60 max-w-md mx-auto leading-relaxed">
                        Oops! The page youre looking for doesnt exist,
                        may have been moved, or is temporarily unavailable.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9">
                    <Link
                        href="/"
                        className="btn btn-primary w-full sm:w-auto px-7"
                    >
                        <Home size={18} />
                        Back to Home
                    </Link>
                </div>

            </div>
        </main>
    );
}
