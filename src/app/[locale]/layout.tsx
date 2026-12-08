import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TelemetryBar } from "@/components/layout/TelemetryBar";
import { getMessages } from "@/data/messages";
import { isSupportedLocale } from "@/lib/i18n";
import { createLocalizedMetadata } from "@/lib/metadata";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    return {};
  }
  return createLocalizedMetadata(locale, "home");
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  // Required for Next.js 16 nonce-based CSP (`src/proxy.ts`):
  // Reading request headers opts HTML rendering into per-request dynamic SSR so
  // Next.js attaches the fresh CSP nonce to all framework hydration scripts.
  await headers();

  const messages = getMessages(locale);

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-[var(--bg-obsidian)] font-sans text-[var(--text-primary)] antialiased">
        <TelemetryBar messages={messages.telemetry} />
        <SiteHeader locale={locale} messages={messages} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} messages={messages} />
      </body>
    </html>
  );
}
