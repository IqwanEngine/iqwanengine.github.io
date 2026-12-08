import { headers } from "next/headers";
import type { ReactNode } from "react";
import "../globals.css";

export default async function RootGroupLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  // Opts root redirect route into dynamic rendering so per-request CSP nonces apply cleanly
  await headers();

  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--bg-obsidian)] text-[var(--text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
