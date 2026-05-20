import { Inter } from "next/font/google";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteInfo } from "@/data/siteInfo";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata = {
  title: `${siteInfo.name} | Accounting & Compliance Services`,
  description: siteInfo.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
