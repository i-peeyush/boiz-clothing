import { ContentPage } from "@/components/shared/content-page";

export const metadata = {
  title: "About Us",
  description: "Learn about BOIZ Clothing - premium streetwear for Gen Z.",
};

export default function AboutPage() {
  return (
    <ContentPage title="About BOIZ">
      <p>
        BOIZ Clothing was born from a simple idea: streetwear should be bold,
        premium, and built for the culture. We&apos;re a Gen Z-first brand creating
        oversized tees, graphic hoodies, cargo pants, and limited edition drops
        that help you find your tribe.
      </p>
      <h2>Our Mission</h2>
      <p>
        To create premium streetwear that empowers self-expression. Every piece
        is designed with quality materials, thoughtful details, and the energy
        of street culture.
      </p>
      <h2>Find Your Tribe</h2>
      <p>
        BOIZ isn&apos;t just a brand — it&apos;s a community. Join thousands of
        tribe members who wear BOIZ with pride.
      </p>
    </ContentPage>
  );
}
