import { Metadata } from "next";
import { notFound } from "next/navigation";
import { productsApi } from "@/lib/api";
import { ProductDetail } from "@/components/product/product-detail";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const product = (await productsApi.getBySlug(slug)) as any;
    return {
      title: product.name,
      description: product.shortDescription ?? product.description.substring(0, 160),
      openGraph: {
        title: product.name,
        description: product.shortDescription ?? product.description.substring(0, 160),
        images: product.images?.[0]?.url ? [product.images[0].url] : [],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: product.name,
        description: product.shortDescription ?? product.description.substring(0, 160),
        images: product.images?.[0]?.url ? [product.images[0].url] : [],
      },
    };
  } catch {
    return { title: "Product Not Found" };
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  try {
    const product = (await productsApi.getBySlug(slug)) as any;
    if (!product) notFound();
    return <ProductDetail product={product} />;
  } catch {
    notFound();
  }
}
