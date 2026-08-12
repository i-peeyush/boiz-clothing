"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, Mic, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { searchProducts } from "@/lib/actions/products";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Awaited<ReturnType<typeof searchProducts>>>([]);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const router = useRouter();

  const doSearch = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const data = await searchProducts(q);
      setResults(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => doSearch(query), 300);
    return () => clearTimeout(timer);
  }, [query, doSearch]);

  const startVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).webkitSpeechRecognition ||
      (window as any).SpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    setListening(true);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  const suggestions = [
    "Oversized Hoodie",
    "Anime Collection",
    "Cargo Pants",
    "Graphic Tee",
    "Limited Drop",
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl rounded-3xl sm:top-[20%] sm:translate-y-0">
        <DialogHeader>
          <DialogTitle>Search BOIZ</DialogTitle>
        </DialogHeader>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, collections..."
            className="pl-11 pr-20"
            autoFocus
            aria-label="Search products"
          />
          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 gap-1">
            {query && (
              <button
                onClick={() => setQuery("")}
                className="rounded-full p-2 hover:bg-muted"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              onClick={startVoiceSearch}
              className={`rounded-full p-2 hover:bg-muted ${listening ? "text-primary animate-pulse" : ""}`}
              aria-label="Voice search"
            >
              <Mic className="h-4 w-4" />
            </button>
          </div>
        </div>

        {!query && (
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/20"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {loading && <p className="text-sm text-muted-foreground">Searching...</p>}

        {results.length > 0 && (
          <ul className="max-h-80 space-y-2 overflow-y-auto">
            {results.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/products/${product.slug}`}
                  onClick={() => onOpenChange(false)}
                  className="flex items-center gap-3 rounded-2xl p-2 hover:bg-muted"
                >
                  {product.images[0] && (
                    <Image
                      src={product.images[0].url}
                      alt={product.name}
                      width={48}
                      height={48}
                      className="rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-primary">
                      {formatPrice(Number(product.price))}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {query && !loading && results.length === 0 && (
          <p className="text-sm text-muted-foreground">No products found.</p>
        )}

        {query && (
          <button
            onClick={() => {
              router.push(`/shop?q=${encodeURIComponent(query)}`);
              onOpenChange(false);
            }}
            className="text-sm font-medium text-primary hover:underline"
          >
            View all results for &quot;{query}&quot;
          </button>
        )}
      </DialogContent>
    </Dialog>
  );
}
