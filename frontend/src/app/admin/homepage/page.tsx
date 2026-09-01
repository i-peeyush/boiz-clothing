"use client";

import { useState } from "react";
import { Sliders, Save, Sparkles, Image as ImageIcon, Video, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AdminHomepageCMSPage() {
  const [announcement, setAnnouncement] = useState("⚡ FREE SHIPPING ON ALL PRE-PAID ORDERS OVER ₹999 | USE CODE 'TRIBE10' FOR 10% OFF ⚡");
  const [heroHeadline, setHeroHeadline] = useState("WEAR YOUR ENERGY.");
  const [heroSubtitle, setHeroSubtitle] = useState("Streetwear engineered for the bold, edgy, and unapologetically expressive Gen Z tribe.");
  const [heroCtaPrimary, setHeroCtaPrimary] = useState("SHOP NEW DROP");
  const [heroCtaSecondary, setHeroCtaSecondary] = useState("EXPLORE HOODIES");
  const [showCountdown, setShowCountdown] = useState(true);
  const [showReels, setShowReels] = useState(true);
  const [showShopTheFit, setShowShopTheFit] = useState(true);
  const [saving, setSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Homepage content & layout updated live!");
    }, 600);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
          Homepage CMS & Section Controls
        </h1>
        <p className="text-sm text-muted-foreground">
          Customize campaign hero copy, announcement tickers, and toggle visual storefront sections.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Announcement Bar */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" /> Top Announcement Bar
          </h2>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
              Marquee Ticker Text
            </label>
            <input
              type="text"
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm font-medium focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Hero Section Copy */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-primary" /> Main Hero Campaign
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Headline (Main Slogan)
              </label>
              <input
                type="text"
                value={heroHeadline}
                onChange={(e) => setHeroHeadline(e.target.value)}
                className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm font-bold focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Subheadline
              </label>
              <textarea
                rows={2}
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm font-medium focus:border-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Primary CTA Text
                </label>
                <input
                  type="text"
                  value={heroCtaPrimary}
                  onChange={(e) => setHeroCtaPrimary(e.target.value)}
                  className="w-full rounded-xl border bg-background px-4 py-2 text-sm font-semibold focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Secondary CTA Text
                </label>
                <input
                  type="text"
                  value={heroCtaSecondary}
                  onChange={(e) => setHeroCtaSecondary(e.target.value)}
                  className="w-full rounded-xl border bg-background px-4 py-2 text-sm font-semibold focus:border-primary focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section Toggles */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Sliders className="h-4 w-4 text-primary" /> Storefront Section Modules
          </h2>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-muted/40 cursor-pointer">
              <div>
                <div className="font-semibold text-sm">Limited Drop Live Countdown Timer</div>
                <div className="text-xs text-muted-foreground">Display ticking drop urgency clock on homepage</div>
              </div>
              <input
                type="checkbox"
                checked={showCountdown}
                onChange={(e) => setShowCountdown(e.target.checked)}
                className="h-5 w-5 accent-primary"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-muted/40 cursor-pointer">
              <div>
                <div className="font-semibold text-sm">TikTok / Instagram Reels Fit Check Carousel</div>
                <div className="text-xs text-muted-foreground">Vertical video showcase with 1-click buy tags</div>
              </div>
              <input
                type="checkbox"
                checked={showReels}
                onChange={(e) => setShowReels(e.target.checked)}
                className="h-5 w-5 accent-primary"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-muted/40 cursor-pointer">
              <div>
                <div className="font-semibold text-sm">"Shop The Fit" Editorial Bundle Section</div>
                <div className="text-xs text-muted-foreground">Bundle complete top + bottom + cap with single checkout trigger</div>
              </div>
              <input
                type="checkbox"
                checked={showShopTheFit}
                onChange={(e) => setShowShopTheFit(e.target.checked)}
                className="h-5 w-5 accent-primary"
              />
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving} className="rounded-xl px-6 font-bold flex items-center gap-2">
            <Save className="h-4 w-4" />
            {saving ? "Publishing Updates..." : "Publish to Storefront"}
          </Button>
        </div>
      </form>
    </div>
  );
}
