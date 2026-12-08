import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import { Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";
import { ConvexAuthNextjsServerProvider } from "@convex-dev/auth/nextjs/server";
import "./globals.css";
import { ConvexClientProvider } from "@/components/providers/ConvexClientProvider";
import { AnalyticsProvider } from "@/components/providers/AnalyticsProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AUF Alumni Network — verified graduates, real opportunities",
  description:
    "A school-verified alumni network and hiring platform for Angeles University Foundation graduates and the employers who want to hire them.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ConvexAuthNextjsServerProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col bg-background text-foreground">
          <ConvexClientProvider>
            <Suspense fallback={null}>
              <AnalyticsProvider>{children}</AnalyticsProvider>
            </Suspense>
            {/*
              Every toast in the application went nowhere until this was here.
              The component existed and was never rendered, so all 295 calls to
              toast.error / toast.success were silent -- a wrong password gave
              no feedback at all, and neither did a failed save. Mounted once
              at the root so every surface has it, rather than per layout where
              one could be forgotten again.
            */}
            <Toaster
              position="top-center"
              richColors
              closeButton
              // Long enough to read a sentence; failures stay until dismissed,
              // because an error that vanishes before it is read is the same
              // as no error.
              duration={5000}
            />
          </ConvexClientProvider>
        </body>
      </html>
    </ConvexAuthNextjsServerProvider>
  );
}
