import type { Metadata } from "next";
import { Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import NavBerPage from "@/Components/NavBer";
import MarqueePage from "@/Components/Marqueee";
import Footer from "@/Components/Fotter";
import { Toaster } from "react-hot-toast";

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["latin", "bengali"],
});



export const metadata: Metadata = {
  title: "Bangla News i",
  description: "this is a new channel",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${notoSerifBengali.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <main className="container mx-auto">
          <Toaster position="top-center" />
          <NavBerPage/>
          <MarqueePage/>
          {children}
          <Footer/>
        </main>

      </body>
    </html >
  );
}
