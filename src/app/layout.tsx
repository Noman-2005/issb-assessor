import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import VisitTracker from "@/components/VisitTracker";
import ObservanceLayer from "@/components/ObservanceLayer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "ISSB Assessor",
  description: "Preparation for the ISSB with Precision",
  appleWebApp: { capable: true, title: "ISSB Assessor", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <VisitTracker />
        <ObservanceLayer />
        {children}
      </body>
    </html>
  );
}