// ============================================
// APP — Root Layout with Theme Provider
// ============================================
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./theme/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Lumière Grand Emporium — Curated for Grand Occasions",
    template: "%s | Lumière Grand Emporium",
  },
  description:
    "Discover our curated collection of luxury products — beauty, fragrances, jewellery, and more. Crafted for grand occasions, delivered with elegance.",
  keywords: ["luxury", "beauty", "fragrances", "jewellery", "grand occasion", "curated", "emporium"],
  authors: [{ name: "Lumière Grand Emporium" }],
  creator: "Lumière Grand Emporium",
  publisher: "Lumière Grand Emporium",
  openGraph: {
    type: "website",
    siteName: "Lumière Grand Emporium",
    title: "Lumière Grand Emporium — Curated for Grand Occasions",
    description:
      "Discover our curated collection of luxury products — beauty, fragrances, jewellery, and more.",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lumière Grand Emporium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumière Grand Emporium",
    description: "Curated luxury products for grand occasions",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-verification-code",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Cormorant:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        
        {/* Favicon */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon.ico" />
      </head>
      <body>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}