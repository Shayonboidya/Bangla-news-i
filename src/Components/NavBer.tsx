import Image from "next/image";
import NavLinksPage from "./NavLinks";
import Link from "next/link";

const NavBerPage = () => {
    return (
        <header className="w-full">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

                    {/* Logo and Branding */}
                    <div className="flex items-center gap-3">
                        <Image
                            src="/images/logo.webp"
                            width={55}
                            height={55}
                            alt="Bangla News Logo"
                            className="rounded-xl object-contain"
                        />

                        <div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                                Bangla News <span className="text-red-600">i</span>
                            </h2>

                            <p className="text-xs sm:text-sm text-gray-500 mt-1">
                                {/* {banglaDate} */}
                            </p>
                        </div>
                    </div>

                    {/* Authentication Buttons */}
                    <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                        
                        <Link href={"/sign-in"} className="btn btn-outline border-gray-300 text-gray-700 hover:bg-gray-100 flex-1 sm:flex-none">
                            সাইন ইন
                        </Link>

                        <Link href={""} className="btn bg-red-600 hover:bg-red-700 border-red-600 text-white flex-1 sm:flex-none">
                            সাইন আউট
                        </Link>
                    </div>

                </div>
            </nav>
            <NavLinksPage></NavLinksPage>
        </header>
    );
};

export default NavBerPage;
