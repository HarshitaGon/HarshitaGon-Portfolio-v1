import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { cn } from "@/lib/utils";

import "./globals.css";

const siteUrl = "https://github.com/HarshitaGon";
const siteTitle = "Harshita Gon - Software Engineer";
const siteDescription =
  "Portfolio of Harshita Gon, a software engineer in Kolkata building scalable backend systems, distributed workflows, and full-stack web applications.";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Harshita Gon" }],
  creator: "Harshita Gon",
  description: siteDescription,
  keywords: [
    "Harshita Gon",
    "software engineer",
    "backend engineer",
    "full-stack developer",
    "Next.js",
    "TypeScript",
    "NestJS",
    "Node.js",
    "distributed systems",
    "Kolkata",
  ],
  metadataBase: new URL(siteUrl),
  openGraph: {
    description: siteDescription,
    locale: "en_IN",
    siteName: "Harshita Gon Portfolio",
    title: siteTitle,
    type: "website",
    url: "/",
  },
  title: {
    default: siteTitle,
    template: "%s | Harshita Gon",
  },
  twitter: {
    card: "summary",
    description: siteDescription,
    title: siteTitle,
  },
};

const themeScript = `
  try {
    const theme = localStorage.getItem("theme");
    document.documentElement.classList.toggle("dark", theme === "dark");
  } catch {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        geistSans.variable,
        geistMono.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
