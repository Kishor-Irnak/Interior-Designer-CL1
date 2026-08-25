import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://dhamuprojects.com"
  ),
  title: "Dhamu Project Solution | Architectural Sanctuary & Interior Design",
  description:
    "We craft spaces where light, texture, and proportion form a quiet dialogue between architecture and emotion — luxury home improvement & interior renovation.",
  openGraph: {
    title: "Dhamu Project Solution | Architectural Sanctuary & Interior Design",
    description:
      "We craft spaces where light, texture, and proportion form a quiet dialogue between architecture and emotion — luxury home improvement & interior renovation.",
    siteName: "Dhamu Project Solution",
    images: [
      {
        url: "/hero1.jpg",
        width: 1200,
        height: 630,
        alt: "Dhamu Project Solution - Architectural Sanctuary",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhamu Project Solution | Architectural Sanctuary & Interior Design",
    description:
      "We craft spaces where light, texture, and proportion form a quiet dialogue between architecture and emotion.",
    images: ["/hero1.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body
        className={`${geistSans.className} font-sans antialiased bg-[#0a0a0a] text-white`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

