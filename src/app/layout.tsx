import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://uscfoundation.org"),
  title: {
    default: "USC Foundation — Education, Dignity, and a Fair Chance for Every Learner",
    template: "%s — USC Foundation",
  },
  description:
    "United Social Change (USC) Foundation's first priority is building an educated society—providing free schooling support, learning centres, scholarships, and mentorship to those who cannot afford an education, alongside legal aid, elder care, and disaster relief.",
  keywords: [
    "USC Foundation",
    "United Social Change Foundation",
    "education NGO",
    "underprivileged education",
    "free schooling",
    "legal aid",
    "elder care",
    "disaster relief",
    "charitable trust",
    "Bengaluru NGO",
    "80G",
  ],
  openGraph: {
    title: "USC Foundation — Education, Dignity, and a Fair Chance for Every Learner",
    description:
      "Building an educated society by giving education to those who cannot afford or access it.",
    url: "https://uscfoundation.org",
    siteName: "USC Foundation",
    images: ["/images/edu-hero.jpg"],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f2b26",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
        </SmoothScroll>
      </body>
    </html>
  );
}
