import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { SITE_INFO } from "@/data/site";

const cairo = Cairo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_INFO.name} | ${SITE_INFO.tagline}`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description:
    "At DP Integrated Ventures, we specialize in delivering critical support services to the oil and gas industry—workforce management, crew liners, inspection & NDT services, corrosion control, and project execution.",
  icons: {
    icon: [
      { url: "/images/favicon-32.jpg", sizes: "32x32", type: "image/jpeg" },
      { url: "/images/favicon-192.jpg", sizes: "192x192", type: "image/jpeg" },
    ],
    apple: "/images/favicon-180.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cairo.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-sage-50 text-sage-950 antialiased selection:bg-emerald-brand selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
