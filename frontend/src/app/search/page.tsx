"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Sparkles, X, ArrowRight, TrendingUp } from "lucide-react";
import { productsApi } from "@/lib/api";
import { ProductCard } from "@/components/shop/product-card";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types";

const POPULAR_SEARCHES = [
  "Oversized",
  "Hoodie",
  "Graphic Tee",
  "Acid Wash",
  "Streetwear",
  "Cargo",
  "Limited Drop",
];

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Product[]>([]);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("boiz_recent_searches");
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch {}
    }

    // Load recommendations / trending products
    productsApi.getAll({ isTrending: "true", limit: "4" }).then((res: any) => {
      setRecommendations(res.data || []);
    }).catch(() => {});
  }, []);

  const handleSearch = async (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    setLoading(true);
    try {
      // Save recent searches
      const updated = [searchTerm, ...recentSearches.filter((s) => s.toLowerCase() !== searchTerm.toLowerCase())].slice(0, 6);
      setRecentSearches(updated);
      localStorage.setItem("boiz_recent_searches", JSON.stringify(updated));

      const res = await productsApi.getAll({ search: searchTerm });
      setResults((res as any).data || []);
      router.replace(`/search?q=${encodeURIComponent(searchTerm)}`);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
  }, [initialQuery]);

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("boiz_recent_searches");
  };

  return (
    <div className="min-h-screen bg-background pb-20 pt-8">
      <div className="container mx-auto max-w-5xl px-4">
        {/* Search Header */}
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl font-black uppercase tracking-tight text-primary sm:text-5xl">
            SEARCH THE DROP
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Find oversized tees, heavyweight hoodies, bottoms & limited collabs.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative mb-8 max-w-2xl mx-auto">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(query);
            }}
            className="relative flex items-center"
          >
            <Search className="absolute left-4 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product name, color, style or vibe..."
              className="h-14 w-full rounded-2xl border-2 border-primary/20 bg-card pl-12 pr-28 text-base font-medium shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-20 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            )}
            <Button
              type="submit"
              size="sm"
              className="absolute right-2.5 rounded-xl px-5 font-bold"
            >
              Search
            </Button>
          </form>
        </div>

        {/* Popular & Recent Tags */}
        <div className="mb-10 space-y-4 max-w-2xl mx-auto">
          {recentSearches.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                <span>Recent Searches</span>
                <button
                  onClick={clearRecentSearches}
                  className="hover:text-primary transition-colors"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQuery(term);
                      handleSearch(term);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/40 px-3.5 py-1 text-xs font-medium text-foreground hover:border-primary hover:bg-primary/10 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              <TrendingUp className="h-3.5 w-3.5 text-primary" />
              <span>Trending Searches</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    setQuery(tag);
                    handleSearch(tag);
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
                >
                  <Sparkles className="h-3 w-3" />
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="py-20 text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            <p className="mt-4 text-sm font-medium text-muted-foreground">Searching catalog...</p>
          </div>
        ) : results.length > 0 ? (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight">
                Found {results.length} item{results.length !== 1 ? "s" : ""}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ) : query ? (
          <div className="py-12 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">No products found for "{query}"</h2>
            <p className="mt-2 text-muted-foreground max-w-md mx-auto text-sm">
              We couldn't find matches for your search. Try checking your spelling or explore our trending collection below.
            </p>

            {/* Recommendations */}
            {recommendations.length > 0 && (
              <div className="mt-12 text-left">
                <h3 className="text-lg font-bold tracking-tight mb-4 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Trending Picks You Might Like
                </h3>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {recommendations.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
