import "./globals.css";
import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-merriweather",
});

export const metadata: Metadata = {
  title: "Babatope E. Akinyemi",
  description:
    "Researcher at Michigan State University focused on digital, smart, and precision technologies in agricultural production.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable}`}>
      {/* Softer site background */}
      <body className="min-h-screen bg-[#F6F7F9] text-slate-900">
        {/* Soft “hero glow” background blobs */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute left-1/2 top-[-220px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#18453B]/10 blur-3xl" />
          <div className="absolute right-[-200px] top-[120px] h-[420px] w-[420px] rounded-full bg-[#CDA434]/15 blur-3xl" />
        </div>

        <Navbar />

        {/* Better page spacing */}
        <main className="pt-10 pb-16">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
