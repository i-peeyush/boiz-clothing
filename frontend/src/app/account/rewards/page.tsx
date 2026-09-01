"use client";

import { useState } from "react";
import { Sparkles, Gift, Share2, Copy, Check, Trophy, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AccountRewardsPage() {
  const [copied, setCopied] = useState(false);
  const referralCode = "BOIZ-TRIBE-9428";
  const referralLink = `https://boizclothing.in/sign-up?ref=${referralCode}`;

  const copyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    toast.success("Referral code copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
          Tribe Rewards & Points
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Earn points on every drop purchase, review, and friend referral.
        </p>
      </div>

      {/* Points & Tier Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-blue-600 to-indigo-700 p-8 text-white shadow-xl mb-8">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-md">
              <Trophy className="h-3.5 w-3.5 text-amber-300" /> Gold Tier Member
            </div>
            <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
              1,240 <span className="text-xl font-medium text-white/80">Tribe Points</span>
            </h2>
            <p className="mt-1 text-sm text-white/80">
              ₹124 worth of instant checkout discount available.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-md border border-white/20 max-w-xs">
            <div className="text-xs font-semibold uppercase text-white/80">Tier Progress</div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-black/20">
              <div className="h-full bg-amber-300 transition-all" style={{ width: "62%" }}></div>
            </div>
            <p className="mt-2 text-xs text-white/90 font-medium">
              760 points needed to reach <strong>Diamond Tier (1.5x Multiplier)</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Referral Program Section */}
      <div className="rounded-2xl border bg-card p-6 shadow-sm mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
            <Gift className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Refer Your Crew, Earn ₹200</h3>
            <p className="text-xs text-muted-foreground">
              Give your friends 15% off their first order, and get 200 points (₹200) when they complete their first drop purchase.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
          <div className="flex w-full items-center justify-between rounded-xl border bg-muted/30 px-4 py-3 font-mono font-bold text-sm">
            <span>{referralCode}</span>
            <button
              onClick={copyCode}
              className="text-xs text-primary hover:underline flex items-center gap-1 font-sans"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy Code"}
            </button>
          </div>

          <Button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: "BOIZ Clothing 15% Off",
                  text: `Use my code ${referralCode} for 15% off premium streetwear at BOIZ Clothing!`,
                  url: referralLink,
                });
              } else {
                copyCode();
              }
            }}
            className="w-full sm:w-auto rounded-xl font-bold flex items-center gap-2"
          >
            <Share2 className="h-4 w-4" /> Share Link
          </Button>
        </div>
      </div>

      {/* Ways to Earn Points */}
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <h3 className="font-bold text-lg mb-4">Ways to Earn Points</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-muted/40 p-4 border border-border/50">
            <div className="font-bold text-primary text-lg">10 Pts / ₹100</div>
            <div className="mt-1 font-semibold text-sm">Shop Products</div>
            <p className="mt-1 text-xs text-muted-foreground">Earn on every paid apparel order.</p>
          </div>

          <div className="rounded-xl bg-muted/40 p-4 border border-border/50">
            <div className="font-bold text-primary text-lg">50 Points</div>
            <div className="mt-1 font-semibold text-sm">Write a Verified Review</div>
            <p className="mt-1 text-xs text-muted-foreground">Add photos for +25 bonus points.</p>
          </div>

          <div className="rounded-xl bg-muted/40 p-4 border border-border/50">
            <div className="font-bold text-primary text-lg">200 Points</div>
            <div className="mt-1 font-semibold text-sm">Refer a Friend</div>
            <p className="mt-1 text-xs text-muted-foreground">Credited on their first purchase.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
