import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals-clean-pro-fixed.css";
import { AppSidebar } from "@/components/layout/app-sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skill-Bridge - Master Your Tech Career Journey",
  description: "Join Skill-Bridge - the ultimate platform for mastering programming skills. Choose your track, solve challenges, and land your dream job with AI-powered learning paths.",
  keywords: "coding, programming, software development, leetcode, algorithms, data structures, career development, AI learning, tech jobs, SDE, DevOps, Data Science, IoT",
  authors: [{ name: "Skill-Bridge Team" }],
  openGraph: {
    title: "Skill-Bridge - Master Your Tech Career Journey",
    description: "The ultimate platform for mastering programming skills across different career tracks with AI-powered personalization",
    type: "website",
    siteName: "Skill-Bridge",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skill-Bridge - Master Your Tech Career Journey",
    description: "The ultimate platform for mastering programming skills across different career tracks",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppSidebar>
          {children}
        </AppSidebar>
      </body>
    </html>
  );
}
