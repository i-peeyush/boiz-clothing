export const dynamic = "force-dynamic";

import { getHomepageData } from "@/lib/actions/products";
import { HeroSection } from "@/components/home/hero-section";
import { MarqueeBanner } from "@/components/home/marquee-banner";
import { ProductSection } from "@/components/home/product-section";
import { CollectionsGrid } from "@/components/home/collections-grid";
import { ReviewsSection } from "@/components/home/reviews-section";
import { BrandStory } from "@/components/home/brand-story";
import { CountdownTimer } from "@/components/home/countdown-timer";
import { TikTokCarousel } from "@/components/home/tiktok-carousel";
import { ShopTheFit } from "@/components/home/shop-the-fit";
import { Lookbook } from "@/components/home/lookbook";
import { UGCGallery } from "@/components/home/ugc-gallery";
import { absoluteUrl } from "@/lib/utils";

export default async function HomePage() {
  const data = await getHomepageData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: data.settings.siteName,
    description: data.settings.tagline,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo.svg"),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection
        title={data.settings.heroTitle ?? "FIND YOUR TRIBE"}
        subtitle={data.settings.heroSubtitle ?? undefined}
        ctaText={data.settings.heroCtaText ?? "SHOP NOW"}
        ctaLink={data.settings.heroCtaLink ?? "/shop"}
        videoUrl={data.settings.heroVideoUrl}
      />
      <CountdownTimer />
      <MarqueeBanner />
      <ProductSection
        title="Trending Now"
        subtitle="What's hot in the tribe"
        products={data.trending}
        viewAllHref="/shop?sort=popular"
      />
      <ProductSection
        title="New Drops"
        subtitle="Fresh off the press"
        products={data.newDrops}
        viewAllHref="/collections/new-drops"
      />
      <CollectionsGrid collections={data.collections} />
      <Lookbook />
      <ProductSection
        title="Best Sellers"
        subtitle="Community favorites"
        products={data.bestSellers}
        viewAllHref="/collections/best-sellers"
      />
      <ShopTheFit />
      <ProductSection
        title="Featured"
        subtitle="Handpicked for you"
        products={data.featured}
        viewAllHref="/shop?featured=true"
      />
      <TikTokCarousel />
      <ReviewsSection />
      <UGCGallery />
      <BrandStory />
    </>
  );
}
