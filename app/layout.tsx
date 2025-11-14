import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const manRopeFont = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Thoughts of Art - Showcase your art and thoughts on art.",
  description:
    "Thoughts of Art is a platform for artists to showcase their art and share their thoughts and ideas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manRopeFont.variable} ${geistMono.variable}`}>
        <div className="bg-amber-50">
          <div className="sticky top-0 z-50">
            <Navbar />
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
