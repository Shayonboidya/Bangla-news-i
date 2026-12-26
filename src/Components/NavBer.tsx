import Image from "next/image";
import NavLinksPage from "./NavLinks";
import UserInfoPage from "./UserInfo";
import Link from "next/link";

const NavBerPage = () => {
    const banglaDate = new Intl.DateTimeFormat("bn-BD", {
        timeZone: "Asia/Dhaka",
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date());

    return (
        <header className="w-full">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

                    {/* Logo and Branding */}
                    <Link href={'/'}>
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
                                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                                    {banglaDate} বঙ্গাব্দ
                                </p>
                            </div>
                        </div>
                    </Link>
                    {/* Authentication Buttons */}
                    <UserInfoPage />

                </div>
            </nav>
            <NavLinksPage></NavLinksPage>
        </header>
    );
};

export default NavBerPage;
