import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "ForwardLane | AI-Powered Decision Intelligence",
    template: "%s | ForwardLane",
  },
  description:
    "ForwardLane builds AI products that transform industries — from medical second opinions to trend intelligence, ebook creation, and narrative content engines.",
  metadataBase: new URL("https://forwardlane.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://forwardlane.com",
    siteName: "ForwardLane",
    title: "ForwardLane | AI-Powered Decision Intelligence",
    description:
      "Building the next generation of AI products. Second-Opinion, FlipMyEra, Trendpilot, NarrativeReactor.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ForwardLane | AI-Powered Decision Intelligence",
    description:
      "Building the next generation of AI products across healthcare, publishing, and media.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ForwardLane",
  url: "https://forwardlane.com",
  logo: "https://forwardlane.com/logo.png",
  description:
    "AI-powered decision intelligence company building products across healthcare, publishing, trend analysis, and content creation.",
  founder: {
    "@type": "Person",
    name: "Nathan Krishnan",
  },
  sameAs: [
    "https://www.linkedin.com/company/forwardlane",
    "https://twitter.com/forwardlane",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
