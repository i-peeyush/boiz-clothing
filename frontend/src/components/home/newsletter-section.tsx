"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSubscribeNewsletter } from "@/hooks/useApi";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const subscribeMutation = useSubscribeNewsletter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      await subscribeMutation.mutateAsync(email);
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-16 md:py-24" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-primary via-primary/80 to-accent p-12 sm:p-16">
          <div className="relative z-10 max-w-xl">
            <h2
              id="newsletter-heading"
              className="font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl"
            >
              Join the Tribe
            </h2>
            <p className="mt-4 text-lg text-white/80">
              Get early access to drops, exclusive coupons, and style inspo.
              No spam, just fire fits.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                aria-label="Email for newsletter"
                className="flex-1 rounded-full bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white focus:ring-white/30"
                disabled={status === "loading"}
              />
              <Button
                type="submit"
                variant="outline"
                className="shrink-0 border-white text-white hover:bg-white/10"
                disabled={status === "loading"}
              >
                {status === "loading" ? (
                  "Subscribing..."
                ) : status === "success" ? (
                  "Subscribed! <ArrowRight className=\"h-4 w-4\" />"
                ) : (
                  <>
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
            {status === "success" && (
              <p className="mt-3 text-sm text-green-300">Thanks for joining the tribe!</p>
            )}
            {status === "error" && (
              <p className="mt-3 text-sm text-red-300">Something went wrong. Please try again.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}