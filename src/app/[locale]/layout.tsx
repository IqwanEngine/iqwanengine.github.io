import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { ScrollToTopOnRoute } from "@/components/layout/ScrollToTopOnRoute";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { NeuralBackdrop } from "@/components/visuals/NeuralBackdrop";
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

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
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
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`}
    >
      <body className="relative isolate flex min-h-screen flex-col overflow-x-hidden bg-[var(--bg-obsidian)] font-sans text-[var(--text-primary)] antialiased">
        <NeuralBackdrop className="fixed inset-0 z-0 opacity-60" />
        <SiteHeader locale={locale} messages={messages} />
        <main id="main-content" className="relative z-10 flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} messages={messages} />
        <ScrollToTopOnRoute />
        <BackToTopButton label={messages.accessibility.backToTop} />
      </body>
    </html>
  );
}
