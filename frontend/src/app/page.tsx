import { Suspense } from "react";
import { HeroSection } from "@/components/home/hero-section";
import { ProductSection } from "@/components/home/product-section";
import { CollectionsGrid } from "@/components/home/collections-grid";
import { BrandStory } from "@/components/home/brand-story";
import { ReviewsSection } from "@/components/home/reviews-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { CountdownTimer } from "@/components/home/countdown-timer";
import { ReelsCarousel } from "@/components/home/reels-carousel";
import { ShopTheFit } from "@/components/home/shop-the-fit";
import { Footer } from "@/components/layout/footer";
import { productsApi } from "@/lib/api";

async function getHomepageData() {
  try {
    const response = (await productsApi.getHomepageData()) as any;
    return response;
  } catch (error) {
    return null;
  }
}

async function getProducts(filters: Record<string, string>) {
  try {
    const response = (await productsApi.getAll(filters)) as any;
    return response?.data || [];
  } catch (error) {
    return [];
  }
}

async function getCollections() {
  try {
    const collections = (await productsApi.getCollections()) as any[];
    return collections || [];
  } catch (error) {
    return [];
  }
}

export default async function HomePage() {
  const [homepageData, trendingProducts, bestSellers, newDrops, animeProducts, collections] = await Promise.all([
    getHomepageData(),
    getProducts({ trending: "true", limit: "8" }),
    getProducts({ bestSeller: "true", limit: "8" }),
    getProducts({ newDrop: "true", limit: "8" }),
    getProducts({ category: "graphic-tshirts", limit: "8" }),
    getCollections(),
  ]);

  const settings = homepageData?.settings;
  const banners = homepageData?.banners ?? [];

  return (
    <main className="min-h-screen bg-background space-y-16 sm:space-y-24 pb-16">
      <Suspense fallback={<div className="h-[80vh] animate-pulse bg-stone-100" />}>
        <HeroSection
          title={settings?.heroTitle}
          subtitle={settings?.heroSubtitle}
          ctaText={settings?.heroCtaText}
          ctaLink={settings?.heroCtaLink}
          videoUrl={settings?.heroVideoUrl}
        />
      </Suspense>

      {/* Marquee Ticker */}
      <div className="bg-primary py-3 overflow-hidden text-white font-extrabold text-xs sm:text-sm tracking-widest uppercase shadow-md">
        <div className="flex gap-8 whitespace-nowrap animate-marquee">
          <span>FIND YOUR TRIBE • LIMITED STREETWEAR DROPS • FREE EXPRESS SHIPPING OVER ₹999 • BOIZ CLOTHING • OVERSIZED FITS • ANIME & MARVEL COLLECTIONS •</span>
          <span>FIND YOUR TRIBE • LIMITED STREETWEAR DROPS • FREE EXPRESS SHIPPING OVER ₹999 • BOIZ CLOTHING • OVERSIZED FITS • ANIME & MARVEL COLLECTIONS •</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* Countdown Timer */}
        <Suspense fallback={<div className="h-48 animate-pulse bg-stone-100 rounded-3xl" />}>
          <CountdownTimer dropName="ANIME WAVE CYBER DROP" />
        </Suspense>

        {/* Product Section 1: Trending */}
        <Suspense fallback={<div className="h-96 animate-pulse bg-stone-100 rounded-3xl" />}>
          <ProductSection
            title="TRENDING NOW 🔥"
            subtitle="The hottest drops flying off the shelves"
            products={trendingProducts}
            viewAllHref="/shop?sort=popular"
          />
        </Suspense>

        {/* TikTok Video Reels */}
        <Suspense fallback={<div className="h-96 animate-pulse bg-stone-100 rounded-3xl" />}>
          <ReelsCarousel />
        </Suspense>

        {/* Shop The Fit */}
        <Suspense fallback={<div className="h-96 animate-pulse bg-stone-100 rounded-3xl" />}>
          <ShopTheFit />
        </Suspense>

        {/* Anime & Street Collection */}
        <Suspense fallback={<div className="h-96 animate-pulse bg-stone-100 rounded-3xl" />}>
          <ProductSection
            title="ANIME & GRAPHIC COLLECTION ⚡"
            subtitle="Streetwear inspired by Japanese pop culture"
            products={animeProducts}
            viewAllHref="/collections/anime"
          />
        </Suspense>

        {/* Best Sellers */}
        <Suspense fallback={<div className="h-96 animate-pulse bg-stone-100 rounded-3xl" />}>
          <ProductSection
            title="BEST SELLERS ⭐"
            subtitle="Customer favorites that never disappoint"
            products={bestSellers}
            viewAllHref="/shop?sort=popular"
          />
        </Suspense>

        {/* Collections Grid */}
        <Suspense fallback={<div className="h-64 animate-pulse bg-stone-100 rounded-3xl" />}>
          <CollectionsGrid collections={collections} />
        </Suspense>

        {/* Brand Story */}
        <Suspense fallback={<div className="h-96 animate-pulse bg-stone-100 rounded-3xl" />}>
          <BrandStory />
        </Suspense>

        {/* Customer Reviews */}
        <Suspense fallback={<div className="h-96 animate-pulse bg-stone-100 rounded-3xl" />}>
          <ReviewsSection />
        </Suspense>

        {/* Newsletter */}
        <Suspense fallback={<div className="h-64 animate-pulse bg-stone-100 rounded-3xl" />}>
          <NewsletterSection />
        </Suspense>
      </div>

      <Footer settings={settings} />
    </main>
  );
}