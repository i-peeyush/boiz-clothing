"use client";

import { useState } from "react";
import { Sparkles, Tag, Timer, Zap, Send, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AdminMarketingPage() {
  const [flashSaleActive, setFlashSaleActive] = useState(true);
  const [flashDiscount, setFlashDiscount] = useState(25);
  const [targetCollection, setTargetCollection] = useState("limited-edition");
  const [countdownHours, setCountdownHours] = useState(18);

  const handleSaveCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Marketing flash campaign updated live!");
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
          Marketing & Flash Drops Engine
        </h1>
        <p className="text-sm text-muted-foreground">
          Configure timed flash drops, automated discount multipliers, and VIP tribe promotional campaigns.
        </p>
      </div>

      <form onSubmit={handleSaveCampaign} className="space-y-6">
        {/* Flash Drop Config */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-500" /> Live Flash Sale Configuration
            </h2>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={flashSaleActive}
                onChange={(e) => setFlashSaleActive(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              <span className="ml-2 text-xs font-bold uppercase">{flashSaleActive ? "Active" : "Paused"}</span>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Discount Percentage (%)
              </label>
              <input
                type="number"
                min="5"
                max="90"
                value={flashDiscount}
                onChange={(e) => setFlashDiscount(parseInt(e.target.value) || 0)}
                className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm font-bold focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Target Collection
              </label>
              <select
                value={targetCollection}
                onChange={(e) => setTargetCollection(e.target.value)}
                className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm font-medium focus:border-primary focus:outline-none"
              >
                <option value="limited-edition">Limited Edition Drop</option>
                <option value="new-drops">New Arrivals Drop</option>
                <option value="oversized">Oversized Hoodies</option>
                <option value="all">Entire Catalog</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Live Countdown Clock (Hours)
              </label>
              <input
                type="number"
                min="1"
                max="168"
                value={countdownHours}
                onChange={(e) => setCountdownHours(parseInt(e.target.value) || 0)}
                className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm font-bold focus:border-primary focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Promo Campaigns */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Tag className="h-4 w-4 text-primary" /> Active Auto-Promotions
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border bg-muted/30 p-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm">FREE SHIPPING ON ₹999+</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">LIVE</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Automatically unlocks free ground express delivery across all Indian pin codes.
              </p>
            </div>

            <div className="rounded-xl border bg-muted/30 p-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm">CODE: TRIBE10</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">LIVE</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                10% instant discount on orders over ₹1,499 for new and returning customers.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" className="rounded-xl px-6 font-bold flex items-center gap-2">
            <Sparkles className="h-4 w-4" /> Save Campaign Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
