
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-gray-950 text-gray-300 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

                {/* Footer Main Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Website Info */}
                    <div>
                        <Link href="/" className="text-2xl font-bold text-white">
                            Bangla News <span className="text-red-500">i</span>
                        </Link>

                        <p className="text-sm leading-7 text-gray-400 mt-4">
                            দেশ ও বিশ্বের সর্বশেষ সংবাদ, গুরুত্বপূর্ণ ঘটনা
                            এবং নির্ভরযোগ্য তথ্য জানতে আমাদের সাথেই থাকুন।
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/" className="hover:text-red-500 transition">
                                    হোম
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-red-500 transition">
                                    আমাদের সম্পর্কে
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-red-500 transition">
                                    যোগাযোগ
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy-policy" className="hover:text-red-500 transition">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-5">
                            Categories
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li>জাতীয়</li>
                            <li>আন্তর্জাতিক</li>
                            <li>খেলাধুলা</li>
                            <li>প্রযুক্তি</li>
                            <li>বিনোদন</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-5">
                            Contact Us
                        </h3>

                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>Email: info@banglanewsi.com</li>
                            <li>Phone: +880 1936864394</li>
                            <li>Address: Bangladesh</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">

                    <p>
                        © 2026 Bangla News i. All rights reserved.
                    </p>

                    <p>
                        Developed with by <a href={`https://www.facebook.com/shayon.boidya/`} className="text-red-500 font-semibold">Shayon</a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
