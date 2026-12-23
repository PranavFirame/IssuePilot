import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth/auth-provider";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: "IssuePilot — AI-Powered GitHub Issue Triage and Repository Intelligence",
  description:
    "Analyze public GitHub repositories, calculate health scores, identify stale backlogs, detect duplicate issues, and triage with AI assistance.",
  keywords: [
    "GitHub",
    "Issue Triage",
    "Repository Health",
    "Open Source",
    "Duplicate Detection",
    "Developer Tools",
  ],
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
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
