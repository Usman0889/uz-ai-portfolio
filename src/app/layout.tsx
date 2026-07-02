import type { Metadata } from "next";
import "./globals.css";
import CursorGlow from "@/components/ui/CursorGlow";
import WhatsAppWidget from "@/components/whatsapp/WhatsAppWidget";

export const metadata: Metadata = {
  title: "Muhammad Usman Zaheer | AI Automation Engineer",
  description:
    "I build AI employees that work 24/7 — AI agents, voice automation, and workflow systems that help businesses scale without hiring more staff.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-white">
        <CursorGlow />
        {children}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
