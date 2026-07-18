import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Javed Saifi | Premium Shopify Frontend Developer & ADA Expert",
  description:
    "Professional portfolio of Javed Saifi, a premium Shopify Frontend Developer. Building high-performance, conversion-oriented custom storefronts, accessible interfaces (ADA WCAG compliance), and speed-optimized layouts.",
  keywords: [
    "Shopify Developer",
    "Shopify Developer",
    "Shopify Theme Development",
    "ADA Accessibility Developer",
    "Shopify Liquid Developer",
    "Shopify Performance Expert",
    "Javed Saifi",
    "Shopify Plus Developer",
    "Custom Cart Drawer",
  ],
  authors: [{ name: "Javed Saifi" }],
  robots: "index, follow",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased dark`}
    >
      <body className="min-h-full bg-[#09090B] text-white font-sans selection:bg-[#4F46E5]/40 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
