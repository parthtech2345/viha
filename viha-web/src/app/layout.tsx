import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: "Viha Enterprises | Industrial Packaging Machinery & Solutions",
  description:
    "The Motion Behind Modern Packaging. Industrial packaging solutions serving the PP/PET domain and multiple industries since 2015.",
  icons: {
    icon: "/images/Asset 1 (1).svg",
    shortcut: "/images/Asset 1 (1).svg",
    apple: "/images/Asset 1 (1).svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${barlow.className} ${barlow.variable} flex min-h-screen flex-col bg-white text-slate-900 antialiased`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
