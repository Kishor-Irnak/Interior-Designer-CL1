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
        url: "/og-image.jpg",
        secureUrl: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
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
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="image_src" href="/og-image.jpg" />
        <meta property="og:image" content="/og-image.jpg" />
        <meta property="og:image:secure_url" content="/og-image.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
      </head>
      <body
        className={`${geistSans.className} font-sans antialiased bg-[#0a0a0a] text-white`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
