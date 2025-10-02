import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import { SessionProvider } from "next-auth/react";
import { ClientProviders } from "@/components/ClientProviders";
import { AuthProvider } from "@/contexts/AuthContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Prompt Enhancer - Supercharge Your ChatGPT Prompts",
  description:
    "Transform your ChatGPT prompts with AI-powered enhancement. Fix grammar, improve clarity, and get better results from your AI conversations.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ClientProviders>
          <Suspense fallback={null}>{children}</Suspense>
          <Analytics />
        </ClientProviders>
      </body>
    </html>
  );
}
