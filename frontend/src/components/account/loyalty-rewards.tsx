"use client";

import { Award, Shield, Zap, Sparkles, Gift, Copy, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function LoyaltyRewards({ points = 1250, tier = "SILVER", referralCode = "BOIZ-TRIBE-782" }: { points?: number; tier?: string; referralCode?: string }) {
  const [copied, setCopied] = useState(false);

  const copyReferral = () => {
    navigator.clipboard.writeText(`https://boizclothing.com?ref=${referralCode}`);
    setCopied(true);
    toast.success("Referral link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const TIERS = [
    { name: "BRONZE", min: 0, color: "from-amber-700 to-amber-900", perk: "5% points back on drops" },
    { name: "SILVER", min: 1000, color: "from-slate-400 to-slate-600", perk: "Free Express shipping & 10% points back" },
    { name: "GOLD", min: 5000, color: "from-amber-400 to-amber-600", perk: "Early drop access (15 min) & Birthday gift" },
    { name: "DIAMOND", min: 10000, color: "from-cyan-400 to-blue-600", perk: "VIP Access, Exclusive merch & 20% points" },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-primary via-indigo-900 to-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles className="h-64 w-64 text-pink-400" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 bg-pink-500/20 text-pink-300 border border-pink-400/30 px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase">
              <Shield className="h-3.5 w-3.5" />
              TRIBE VIP REWARDS
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-black uppercase tracking-tight">
              {tier} MEMBER
            </h2>
            <p className="mt-1 text-sm text-stone-300">
              Earn 1 Tribe Point for every ₹10 spent. Unlock exclusive drops.
            </p>
          </div>

          <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center min-w-[180px]">
            <span className="text-xs font-bold text-pink-300 uppercase tracking-widest block">YOUR BALANCE</span>
            <span className="text-4xl font-black text-white">{points.toLocaleString()}</span>
            <span className="text-[10px] text-stone-400 block mt-1">TRIBE REWARD POINTS</span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`p-4 rounded-2xl border transition-all ${
                tier === t.name
                  ? "bg-white/10 border-pink-400 shadow-lg scale-105"
                  : "bg-black/20 border-white/5 opacity-70"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black tracking-wider uppercase text-white">{t.name}</span>
                <Award className="h-4 w-4 text-pink-400" />
              </div>
              <p className="text-[10px] text-stone-300 mt-2 font-medium">{t.perk}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-stone-900 text-white rounded-3xl p-6 border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-pink-500/20 text-pink-400 flex items-center justify-center">
            <Gift className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg uppercase">Refer Your Tribe & Earn ₹200</h3>
            <p className="text-xs text-stone-400">Give your friends ₹100 off, get 200 Tribe Points when they purchase.</p>
          </div>
        </div>

        <Button onClick={copyReferral} className="bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl text-xs px-5 h-11 shrink-0">
          {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
          {copied ? "COPIED LINK" : "COPY REFERRAL LINK"}
        </Button>
      </div>
    </div>
  );
}
