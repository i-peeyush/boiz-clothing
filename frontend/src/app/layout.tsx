import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = { variable: "font-sans" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "BOIZ Clothing - Find Your Tribe",
    template: "%s | BOIZ Clothing",
  },
  description: "Bold streetwear drops for the culture. Shop the latest trends in urban fashion.",
  keywords: ["streetwear", "clothing", "fashion", "urban", "BOIZ"],
  authors: [{ name: "BOIZ Clothing" }],
  creator: "BOIZ Clothing",
  publisher: "BOIZ Clothing",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://boizclothing.com",
    siteName: "BOIZ Clothing",
    title: "BOIZ Clothing - Find Your Tribe",
    description: "Bold streetwear drops for the culture.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BOIZ Clothing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BOIZ Clothing",
    description: "Bold streetwear drops for the culture.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#2563EB",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://img.clerk.com" />
      </head>
      <body className="font-sans bg-white text-gray-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}