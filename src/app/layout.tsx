import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import AppProviders from "@/components/providers/app-providers";
import SiteShell from "@/components/public/site-shell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FORM & FUNCTION | Personal Training & Fitness Coaching",
    template: "%s | FORM & FUNCTION",
  },
  description:
    "Personalised fitness coaching for weight loss, muscle building, strength, conditioning and sustainable lifestyle improvement.",
  keywords: [
    "personal trainer",
    "fitness coach",
    "weight loss coaching",
    "muscle building",
    "personal training",
    "nutrition guidance",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171A1F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <AppProviders>
          <SiteShell>{children}</SiteShell>
        </AppProviders>
      </body>
    </html>
  );
}