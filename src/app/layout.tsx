import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Figtree } from "next/font/google";



export const metadata: Metadata = {
  title: 'Prime Forex | Master Your Trading Journey',
  description: 'Unlock unparalleled opportunities in global currency markets with Prime Forex. Access advanced tools, expert insights, and seamless execution for superior trading performance.',
  keywords: ["forex, trading, currency, foreign exchange, algo trading, prime forex, trading products, investment, financial tools"],
  openGraph: {
    "title": "Prime Forex | Master Your Trading Journey",
    "description": "Unlock unparalleled opportunities in global currency markets with Prime Forex. Access advanced tools, expert insights, and seamless execution for superior trading performance.",
    "url": "https://www.primeforex.com",
    "siteName": "Prime Forex",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/stock-exchange-trading-forex-finance-graphic-concept_53876-120906.jpg",
        "alt": "Forex trading dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Prime Forex | Master Your Trading Journey",
    "description": "Unlock unparalleled opportunities in global currency markets with Prime Forex. Access advanced tools, expert insights, and seamless execution for superior trading performance.",
    "images": [
      "http://img.b2bpic.net/free-photo/stock-exchange-trading-forex-finance-graphic-concept_53876-120906.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${figtree.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
