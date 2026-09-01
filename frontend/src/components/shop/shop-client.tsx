"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/shop/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Product, Category, Collection } from "@/types";

interface ShopClientProps {
  products: Product[];
  categories: Category[];
  collections: Collection[];
  initialQuery?: string;
  loading?: boolean;
  error?: string | null;
}

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Popular" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const fitOptions = ["Oversized", "Regular Fit"];
const genders = ["Unisex", "Men", "Women"];

export function ShopClient({
  products,
  categories,
  collections,
  initialQuery = "",
  loading = false,
  error = null,
}: ShopClientProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState("newest");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [selectedFit, setSelectedFit] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);

  const filtered = products
    .filter((p) => {
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      if (selectedFit && (p as { fit?: string }).fit !== selectedFit) return false;
      const price = Number(p.price);
      if (price < priceRange[0] || price > priceRange[1]) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return Number(a.price) - Number(b.price);
        case "price-desc":
          return Number(b.price) - Number(a.price);
        case "popular":
          return ((b as { soldCount?: number }).soldCount ?? 0) - ((a as { soldCount?: number }).soldCount ?? 0);
        case "rating":
          return b.averageRating - a.averageRating;
        default:
          return 0;
      }
    });

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[3/4] rounded-3xl bg-gray-200" />
              <div className="mt-3 h-4 bg-gray-200 rounded w-3/4" />
              <div className="mt-1 h-4 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 text-center">
        <p className="text-error">{error}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-black uppercase tracking-tight">
          Shop
        </h1>
        <p className="mt-2 text-muted-foreground">
          {filtered.length} products found
        </p>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-4">
        <Input
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-xs"
          aria-label="Search products"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="h-11 rounded-2xl border border-input bg-background px-4 text-sm"
          aria-label="Sort products"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <Button
          variant="outline"
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
      </div>

      <div className="flex gap-8">
        <aside
          className={cn(
            "w-64 shrink-0 space-y-6",
            filtersOpen ? "block" : "hidden lg:block"
          )}
          aria-label="Product filters"
        >
          <FilterGroup title="Category">
            {categories.map((cat) => (
              <FilterButton
                key={cat.id}
                active={selectedCategory === cat.slug}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === cat.slug ? null : cat.slug
                  )
                }
                label={cat.name}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Collection">
            {collections.map((col) => (
              <FilterButton
                key={col.id}
                active={selectedCollection === col.slug}
                onClick={() =>
                  setSelectedCollection(
                    selectedCollection === col.slug ? null : col.slug
                  )
                }
                label={col.name}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Fit">
            {fitOptions.map((fit) => (
              <FilterButton
                key={fit}
                active={selectedFit === fit}
                onClick={() =>
                  setSelectedFit(selectedFit === fit ? null : fit)
                }
                label={fit}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Price Range">
            <div className="space-y-2">
              <Input
                type="number"
                placeholder="Min"
                value={priceRange[0]}
                onChange={(e) =>
                  setPriceRange([Number(e.target.value), priceRange[1]])
                }
                aria-label="Minimum price"
              />
              <Input
                type="number"
                placeholder="Max"
                value={priceRange[1]}
                onChange={(e) =>
                  setPriceRange([priceRange[0], Number(e.target.value)])
                }
                aria-label="Maximum price"
              />
            </div>
          </FilterGroup>
        </aside>

        <div className="flex-1">
          {filtered.length === 0 ? (
            <p className="py-16 text-center text-muted-foreground">
              No products match your filters.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wider">
        {title}
      </h3>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "block w-full rounded-xl px-3 py-2 text-left text-sm transition-colors",
        active
          ? "bg-primary/10 font-medium text-primary"
          : "hover:bg-muted"
      )}
    >
      {label}
    </button>
  );
}