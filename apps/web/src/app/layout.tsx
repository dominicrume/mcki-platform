import "../styles/globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-playfair",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mckisolutions.com"),
  title: "MCKI Solutions | UK and international admissions. AI that works.",
  description:
    "MCKI Solutions. One brand, two divisions. UK and international university admissions, and AI agents built for your business. Birmingham, UK.",
  openGraph: {
    title: "MCKI Solutions",
    description:
      "UK and international university admissions, and AI agents built for your business.",
    type: "website",
    url: "https://www.mckisolutions.com",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A192F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-ink text-white font-sans min-h-screen antialiased selection:bg-ai/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
