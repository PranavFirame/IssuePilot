import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth/auth-provider";
import { GlobalNavbar } from "@/components/navbar";
import { PageTransition } from "@/components/page-transition";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

const appUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://issue-pilot-one.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "IssuePilot — AI-Powered GitHub Issue Triage and Repository Intelligence",
    template: "%s | IssuePilot",
  },
  description:
    "Analyze public GitHub repositories, calculate health scores, identify stale backlogs, detect duplicate issues, and triage with AI assistance.",
  keywords: [
    "IssuePilot",
    "GitHub",
    "Issue Triage",
    "Repository Health",
    "Open Source",
    "Duplicate Detection",
    "Developer Tools",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: appUrl,
    siteName: "IssuePilot",
    title: "IssuePilot — AI-Powered GitHub Issue Triage and Repository Intelligence",
    description:
      "Analyze public GitHub repositories, calculate health scores, detect duplicate issues, and triage with AI assistance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IssuePilot — AI-Powered GitHub Issue Triage",
    description:
      "Health scoring, duplicate radar, and AI triage for any public GitHub repository.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen flex flex-col font-sans relative overflow-x-clip w-full max-w-full bg-background text-foreground">
        <ThemeProvider>
          <AuthProvider>
            <GlobalNavbar />
            <PageTransition>{children}</PageTransition>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
