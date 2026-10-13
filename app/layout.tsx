import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Josefin_Sans, Nunito_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Loader from "@/components/Loader";
import ImageProtection from "@/components/ImageProtection";
import "./globals.css";

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bijin Beyond Borders",
  description: "Travels, projects, and the spaces between: collected by someone who looks slowly and moves often.",
  openGraph: {
    title: "Bijin Beyond Borders",
    description: "Travels, projects, and the spaces between.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${josefinSans.variable} ${nunitoSans.variable}`}>
        <SmoothScroll>
          <ImageProtection />
          <Loader />
          <Cursor />
          <Nav />
          {children}
        </SmoothScroll>
        {/* Cloudflare Web Analytics — privacy-friendly, no cookies, no banner. */}
        <Script
          strategy="afterInteractive"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "55a182867e5848f6a710091450c4f60a"}'
        />
      </body>
    </html>
  );
}
