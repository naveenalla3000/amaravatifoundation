import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amaravati-foundation.vercel.app"),
  title: {
    default: "Amaravati Foundation",
    template: "%s | Amaravati Foundation",
  },
  description:
    "A premium international foundation platform advancing education access, medical tourism support, and transparent social impact.",
  openGraph: {
    title: "Amaravati Foundation",
    description:
      "Connecting students, patients, and communities through education and healthcare access.",
    type: "website",
    url: "https://amaravati-foundation.vercel.app",
    siteName: "Amaravati Foundation",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full bg-white text-slate-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
