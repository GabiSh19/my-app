import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LuxeEstate — Luxury Real Estate",
  description: "Find your sanctuary with LuxeEstate. Curated luxury properties for the discerning eye.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-clear-day text-nordic selection:bg-mosque selection:text-white flex flex-col">
        {children}
      </body>
    </html>
  );
}
