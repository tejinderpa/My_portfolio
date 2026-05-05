import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Tejinderpal Singh | AI Enthusiast | MERN Stack Developer | Transforming Data into Apps",
  description: "Portfolio of Tejinderpal Singh, Computer Science undergraduate at NIT Jalandhar, specializing in AI, MERN Stack Development, and Data Transformation.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${plusJakarta.variable} font-sans bg-background text-foreground antialiased selection:bg-accent/30 selection:text-accent`}
      >
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
        </SmoothScroll>
        {/* Footer could go here */}
      </body>
    </html>
  );
}
