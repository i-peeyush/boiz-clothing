"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Ruler, Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SizeGuidePage() {
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [recommendedSize, setRecommendedSize] = useState<string | null>(null);

  const calculateSize = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseInt(height);
    const w = parseInt(weight);

    if (!h || !w) return;

    if (h < 165 || w < 60) setRecommendedSize("S (Boxy)");
    else if (h <= 178 && w <= 75) setRecommendedSize("M (Oversized)");
    else if (h <= 186 && w <= 90) setRecommendedSize("L (Heavy Oversized)");
    else setRecommendedSize("XL (Ultra Boxy)");
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <section className="bg-gradient-to-b from-primary/10 via-background to-background py-16 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="font-display text-4xl font-black uppercase tracking-tight sm:text-6xl">
            Size & Fit Guide
          </h1>
          <p className="mt-2 text-muted-foreground text-lg">
            BOIZ fits are engineered with drop shoulders and boxy silhouettes. Find your exact size.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Interactive Size Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-primary/20 bg-primary/5 p-8 shadow-lg"
        >
          <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase">
            <Sparkles className="h-5 w-5" /> AI Fit Finder Calculator
          </div>
          <h2 className="mt-2 font-display text-2xl font-black uppercase">Find Your Perfect Tribe Size</h2>

          <form onSubmit={calculateSize} className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="text-xs font-bold uppercase text-muted-foreground">Height (cm)</label>
              <Input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="e.g. 175"
                required
                className="mt-1 bg-background"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-muted-foreground">Weight (kg)</label>
              <Input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g. 70"
                required
                className="mt-1 bg-background"
              />
            </div>

            <div className="flex items-end">
              <Button type="submit" size="lg" className="w-full font-bold uppercase rounded-full">
                Calculate Size
              </Button>
            </div>
          </form>

          {recommendedSize && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 rounded-2xl bg-card p-6 border border-primary/30 text-center"
            >
              <span className="text-xs font-bold uppercase text-muted-foreground">Recommended Fit</span>
              <p className="font-display text-3xl font-black text-primary mt-1">{recommendedSize}</p>
            </motion.div>
          )}
        </motion.div>

        {/* Measurement Table */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-black uppercase flex items-center gap-2">
            <Ruler className="h-6 w-6 text-primary" /> Size Chart (Inches)
          </h2>

          <div className="overflow-x-auto rounded-3xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted text-xs uppercase font-bold text-muted-foreground border-b border-border">
                <tr>
                  <th className="p-4">Size</th>
                  <th className="p-4">Chest (Inches)</th>
                  <th className="p-4">Length (Inches)</th>
                  <th className="p-4">Shoulder (Inches)</th>
                  <th className="p-4">Sleeve (Inches)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="p-4 font-bold">Small (S)</td>
                  <td className="p-4">42&quot;</td>
                  <td className="p-4">28&quot;</td>
                  <td className="p-4">21&quot;</td>
                  <td className="p-4">8.5&quot;</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">Medium (M)</td>
                  <td className="p-4">44&quot;</td>
                  <td className="p-4">29&quot;</td>
                  <td className="p-4">22&quot;</td>
                  <td className="p-4">9.0&quot;</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">Large (L)</td>
                  <td className="p-4">46&quot;</td>
                  <td className="p-4">30&quot;</td>
                  <td className="p-4">23&quot;</td>
                  <td className="p-4">9.5&quot;</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">X-Large (XL)</td>
                  <td className="p-4">48&quot;</td>
                  <td className="p-4">31&quot;</td>
                  <td className="p-4">24&quot;</td>
                  <td className="p-4">10.0&quot;</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
