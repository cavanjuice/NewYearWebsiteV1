import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Space_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/core/SmoothScroll";
import { CustomCursor } from "@/components/core/CustomCursor";
import { MobileNav } from "@/components/layout/MobileNav";
import { cn } from "@/lib/utils";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const spaceMono = Space_Mono({ weight: "400", subsets: ["latin"], variable: "--font-accent" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-hand" });

export const metadata: Metadata = {
  title: "Acte de Minuit | New Year 2025",
  description: "A digital archive for the midnight acts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(playfair.variable, dmSans.variable, spaceMono.variable, caveat.variable)} suppressHydrationWarning>
      <body className="antialiased selection:bg-gold selection:text-midnight">
        <SmoothScroll>
          <CustomCursor />
          <MobileNav />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
