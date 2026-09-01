"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const PLACEHOLDER = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80";
async function main() {
    console.log("🌱 Seeding BOIZ database...");
    await prisma.siteSettings.upsert({
        where: { id: "default" },
        update: {},
        create: {
            siteName: "BOIZ Clothing",
            tagline: "Find Your Tribe.",
            heroTitle: "FIND YOUR TRIBE",
            heroSubtitle: "Bold streetwear drops for the culture. Limited editions. Premium fits.",
            heroCtaText: "SHOP NOW",
            heroCtaLink: "/shop",
            seoTitle: "BOIZ Clothing | Find Your Tribe - Premium Streetwear",
            seoDescription: "Premium streetwear for Gen Z. Oversized tees, hoodies, cargo pants & limited drops.",
            instagramUrl: "https://instagram.com/boizclothing",
            youtubeUrl: "https://youtube.com/@boizclothing",
            supportEmail: "support@boizclothing.com",
        },
    });
    const categories = await Promise.all([
        { name: "Oversized T-shirts", slug: "oversized-tshirts" },
        { name: "Graphic T-shirts", slug: "graphic-tshirts" },
        { name: "Hoodies", slug: "hoodies" },
        { name: "Sweatshirts", slug: "sweatshirts" },
        { name: "Cargo Pants", slug: "cargo-pants" },
        { name: "Accessories", slug: "accessories" },
        { name: "Caps", slug: "caps" },
        { name: "Shirts", slug: "shirts" },
    ].map((cat, i) => prisma.category.upsert({
        where: { slug: cat.slug },
        update: {},
        create: { ...cat, sortOrder: i },
    })));
    const collections = await Promise.all([
        { name: "New Drops", slug: "new-drops", isFeatured: true },
        { name: "Limited Edition", slug: "limited-edition", isLimited: true },
        { name: "Anime Collection", slug: "anime", isFeatured: true },
        { name: "Marvel Collection", slug: "marvel" },
        { name: "Street Collection", slug: "street", isFeatured: true },
        { name: "Vintage Collection", slug: "vintage" },
        { name: "Trending Collection", slug: "trending", isFeatured: true },
        { name: "Best Sellers", slug: "best-sellers", isFeatured: true },
        { name: "Gen Z Collection", slug: "gen-z", isFeatured: true },
    ].map((col, i) => prisma.collection.upsert({
        where: { slug: col.slug },
        update: {},
        create: { ...col, sortOrder: i },
    })));
    const products = [
        {
            name: "BOIZ Oversized Tribe Tee",
            slug: "boiz-oversized-tribe-tee",
            sku: "BOIZ-TEE-001",
            price: 1299,
            compareAtPrice: 1599,
            description: "Premium oversized fit tee with bold BOIZ branding. 100% cotton, relaxed drop-shoulder silhouette perfect for street style.",
            shortDescription: "Oversized cotton tee with bold BOIZ print",
            stock: 150,
            isFeatured: true,
            isNewDrop: true,
            isTrending: true,
            isBestSeller: true,
            fit: "Oversized",
            gender: "Unisex",
            material: "100% Premium Cotton, 220 GSM",
            washInstructions: "Machine wash cold. Do not bleach. Tumble dry low.",
            features: ["Oversized fit", "Drop shoulder", "Screen printed graphic", "Pre-shrunk fabric"],
            tags: ["oversized", "tee", "streetwear"],
            collectionSlugs: ["new-drops", "street", "best-sellers", "gen-z"],
            categorySlugs: ["oversized-tshirts"],
        },
        {
            name: "Anime Wave Graphic Tee",
            slug: "anime-wave-graphic-tee",
            sku: "BOIZ-TEE-002",
            price: 1199,
            description: "Japanese anime-inspired wave graphic on premium oversized tee.",
            shortDescription: "Anime wave graphic oversized tee",
            stock: 100,
            isNewDrop: true,
            isTrending: true,
            fit: "Oversized",
            material: "100% Cotton",
            features: ["Anime graphic", "Oversized fit", "Soft hand feel"],
            tags: ["anime", "graphic", "tee"],
            collectionSlugs: ["anime", "new-drops"],
            categorySlugs: ["graphic-tshirts"],
        },
        {
            name: "Marvel Hero Hoodie",
            slug: "marvel-hero-hoodie",
            sku: "BOIZ-HOOD-001",
            price: 2499,
            compareAtPrice: 2999,
            description: "Premium heavyweight hoodie with Marvel-inspired hero graphic.",
            shortDescription: "Marvel hero graphic hoodie",
            stock: 80,
            isFeatured: true,
            isBestSeller: true,
            isLimitedEdition: true,
            fit: "Oversized",
            material: "80% Cotton, 20% Polyester, 400 GSM",
            features: ["Heavyweight fleece", "Kangaroo pocket", "Drawstring hood"],
            tags: ["marvel", "hoodie", "limited"],
            collectionSlugs: ["marvel", "limited-edition", "best-sellers"],
            categorySlugs: ["hoodies"],
        },
        {
            name: "Street Cargo Pants",
            slug: "street-cargo-pants",
            sku: "BOIZ-CARGO-001",
            price: 1899,
            description: "Utility cargo pants with multiple pockets and relaxed street fit.",
            shortDescription: "Multi-pocket street cargo pants",
            stock: 60,
            isTrending: true,
            fit: "Regular Fit",
            material: "Cotton Twill",
            features: ["6 pockets", "Adjustable cuffs", "Relaxed fit"],
            tags: ["cargo", "pants", "street"],
            collectionSlugs: ["street", "trending"],
            categorySlugs: ["cargo-pants"],
        },
        {
            name: "BOIZ Essential Cap",
            slug: "boiz-essential-cap",
            sku: "BOIZ-CAP-001",
            price: 699,
            description: "Structured cap with embroidered BOIZ logo.",
            shortDescription: "Embroidered logo cap",
            stock: 200,
            isBestSeller: true,
            material: "Cotton Twill",
            features: ["Adjustable strap", "Embroidered logo"],
            tags: ["cap", "accessories"],
            collectionSlugs: ["best-sellers", "gen-z"],
            categorySlugs: ["caps", "accessories"],
        },
        {
            name: "Vintage Wash Sweatshirt",
            slug: "vintage-wash-sweatshirt",
            sku: "BOIZ-SW-001",
            price: 1799,
            description: "Vintage-washed sweatshirt with distressed BOIZ branding.",
            shortDescription: "Vintage wash crewneck sweatshirt",
            stock: 90,
            isFeatured: true,
            fit: "Oversized",
            material: "Cotton Fleece",
            features: ["Vintage wash", "Ribbed cuffs", "Oversized fit"],
            tags: ["vintage", "sweatshirt"],
            collectionSlugs: ["vintage", "street"],
            categorySlugs: ["sweatshirts"],
        },
        {
            name: "Neon Tokyo Hoodie",
            slug: "neon-tokyo-hoodie",
            sku: "BOIZ-HOOD-002",
            price: 2299,
            description: "Cyberpunk-inspired neon Tokyo graphic hoodie.",
            shortDescription: "Neon Tokyo anime hoodie",
            stock: 50,
            isNewDrop: true,
            isLimitedEdition: true,
            fit: "Oversized",
            material: "Heavyweight Fleece",
            features: ["Neon print", "Limited edition", "Oversized hood"],
            tags: ["anime", "hoodie", "neon"],
            collectionSlugs: ["anime", "limited-edition", "new-drops"],
            categorySlugs: ["hoodies"],
        },
        {
            name: "Minimal Logo Shirt",
            slug: "minimal-logo-shirt",
            sku: "BOIZ-SHIRT-001",
            price: 1499,
            description: "Clean minimal button-down with subtle BOIZ embroidery.",
            shortDescription: "Minimal embroidered shirt",
            stock: 70,
            fit: "Regular Fit",
            material: "Cotton Oxford",
            features: ["Embroidered logo", "Button-down collar"],
            tags: ["shirt", "minimal"],
            collectionSlugs: ["gen-z", "street"],
            categorySlugs: ["shirts"],
        },
    ];
    for (const p of products) {
        const { collectionSlugs, categorySlugs, ...productData } = p;
        const product = await prisma.product.upsert({
            where: { slug: p.slug },
            update: {},
            create: productData,
        });
        await prisma.productImage.deleteMany({ where: { productId: product.id } });
        await prisma.productImage.create({
            data: {
                productId: product.id,
                url: PLACEHOLDER,
                alt: p.name,
                sortOrder: 0,
            },
        });
        await prisma.productVariant.deleteMany({ where: { productId: product.id } });
        for (const size of ["S", "M", "L", "XL"]) {
            for (const color of ["Black", "White"]) {
                await prisma.productVariant.create({
                    data: {
                        productId: product.id,
                        size,
                        color,
                        sku: `${p.sku}-${size}-${color.charAt(0)}`,
                        stock: Math.floor(p.stock / 8),
                    },
                });
            }
        }
        await prisma.productFAQ.deleteMany({ where: { productId: product.id } });
        await prisma.productFAQ.createMany({
            data: [
                {
                    productId: product.id,
                    question: "Is this true to size?",
                    answer: "Our oversized fits run 1-2 sizes larger. Size down for a regular fit.",
                    sortOrder: 0,
                },
                {
                    productId: product.id,
                    question: "What is the return policy?",
                    answer: "7-day returns on unworn items with tags attached.",
                    sortOrder: 1,
                },
            ],
        });
        for (const slug of categorySlugs) {
            const cat = categories.find((c) => c.slug === slug);
            if (cat) {
                await prisma.productCategory.upsert({
                    where: {
                        productId_categoryId: {
                            productId: product.id,
                            categoryId: cat.id,
                        },
                    },
                    update: {},
                    create: { productId: product.id, categoryId: cat.id },
                });
            }
        }
        for (const slug of collectionSlugs) {
            const col = collections.find((c) => c.slug === slug);
            if (col) {
                await prisma.productCollection.upsert({
                    where: {
                        productId_collectionId: {
                            productId: product.id,
                            collectionId: col.id,
                        },
                    },
                    update: {},
                    create: { productId: product.id, collectionId: col.id },
                });
            }
        }
    }
    await prisma.coupon.upsert({
        where: { code: "TRIBE10" },
        update: {},
        create: {
            code: "TRIBE10",
            type: "PERCENTAGE",
            value: 10,
            minOrderValue: 999,
            maxUses: 1000,
            isActive: true,
        },
    });
    await prisma.coupon.upsert({
        where: { code: "WELCOME100" },
        update: {},
        create: {
            code: "WELCOME100",
            type: "FIXED",
            value: 100,
            minOrderValue: 500,
            isActive: true,
        },
    });
    await prisma.banner.deleteMany({ where: { location: "homepage" } });
    await prisma.banner.create({
        data: {
            title: "New Drop",
            subtitle: "Limited Edition Anime Collection",
            image: PLACEHOLDER,
            link: "/collections/anime",
            ctaText: "Shop Now",
            location: "homepage",
            sortOrder: 0,
        },
    });
    console.log("✅ Seed completed!");
    console.log(`   ${categories.length} categories`);
    console.log(`   ${collections.length} collections`);
    console.log(`   ${products.length} products`);
    console.log(`   2 coupons (TRIBE10, WELCOME100)`);
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map