import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileNav } from "@/components/layout/mobile-nav";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { getSiteSettings } from "@/lib/actions/products";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = settings.seoTitle ?? `${settings.siteName} | ${settings.tagline}`;
  const description =
    settings.seoDescription ??
    "Premium streetwear for Gen Z. Bold, playful, trendy clothing. Find Your Tribe with BOIZ.";

  return {
    title: { default: title, template: `%s | ${settings.siteName}` },
    description,
    keywords: settings.seoKeywords?.split(",").map((k) => k.trim()),
    openGraph: {
      title,
      description,
      url: process.env.NEXT_PUBLIC_APP_URL,
      siteName: settings.siteName,
      images: settings.ogImage ? [{ url: settings.ogImage }] : [{ url: "/og-image.jpg" }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: { index: true, follow: true },
    manifest: "/manifest.json",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${inter.variable} ${spaceGrotesk.variable} min-h-full font-sans antialiased`}
        >
          <Providers>
            <LoadingScreen />
            <Header />
            <main className="flex-1 pb-20 md:pb-0">{children}</main>
            <Footer />
            <MobileNav />
            <CartDrawer />
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
