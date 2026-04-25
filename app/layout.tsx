import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import DiоramaCanvas from "@/components/DiоramaCanvas";

export const metadata: Metadata = {
  title: "UFO — Inventor",
  description: "I invent things. Some of them exist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">
        <DiоramaCanvas />
        <CustomCursor />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
