import type { Metadata } from "next";
import { Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import NavBerPage from "@/Components/NavBer";
import MarqueePage from "@/Components/Marqueee";
import Footer from "@/Components/Fotter";
import { Toast } from "@heroui/react";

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
      className={`${notoSerifBengali.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <main className="container mx-auto">
          <Toast.Provider placement="top end" />
          <NavBerPage></NavBerPage>
          <MarqueePage></MarqueePage>
          {children}
          <Footer></Footer>
        </main>

      </body>
    </html >
  );
}
