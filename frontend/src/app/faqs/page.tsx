"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, HelpCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

const faqData = [
  {
    category: "Shipping & Delivery",
    questions: [
      {
        q: "How long does shipping take?",
        a: "Standard delivery across India takes 3 to 7 business days. Express shipping delivers within 1-3 business days.",
      },
      {
        q: "Do you offer free shipping?",
        a: "Yes! Free shipping is automatically applied to all orders above ₹999.",
      },
      {
        q: "Do you ship internationally?",
        a: "Currently we ship across India. International shipping to select countries is launching soon!",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a 7-day hassle-free return and exchange policy from the date of delivery. Items must be unworn with tags attached.",
      },
      {
        q: "How do I request a return?",
        a: "Go to Account > Orders or visit our Returns portal to initiate a pickup. Our courier partner will collect the product from your address.",
      },
    ],
  },
  {
    category: "Sizing & Product Care",
    questions: [
      {
        q: "How do your fits run?",
        a: "Most of our tees and hoodies feature an intentioned Boxy / Oversized fit. Check our Size Guide for exact chest & length measurements.",
      },
      {
        q: "How should I wash my BOIZ garments?",
        a: "Cold machine wash inside-out with mild detergent. Do not iron directly over rubberized prints.",
      },
    ],
  },
  {
    category: "Payments & Orders",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept UPI, Credit/Debit Cards, Net Banking, Razorpay, Stripe, and Cash on Delivery (COD).",
      },
      {
        q: "Can I cancel my order?",
        a: "Orders can be cancelled before they enter the Processing or Shipped state from your Account dashboard.",
      },
    ],
  },
];

export default function FAQsPage() {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <section className="bg-gradient-to-b from-primary/10 via-background to-background py-16 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="font-display text-4xl font-black uppercase tracking-tight sm:text-6xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-muted-foreground text-lg">
            Everything you need to know about BOIZ drops, shipping, and sizing.
          </p>

          <div className="relative mx-auto mt-8 max-w-lg">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions (e.g. shipping, returns, sizing)..."
              className="h-12 rounded-full pl-12 shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {faqData.map((cat) => {
            const filteredQuestions = cat.questions.filter(
              (item) =>
                item.q.toLowerCase().includes(search.toLowerCase()) ||
                item.a.toLowerCase().includes(search.toLowerCase())
            );

            if (filteredQuestions.length === 0 && search) return null;

            return (
              <div key={cat.category} className="space-y-4">
                <h2 className="font-display text-xl font-bold uppercase tracking-wider text-primary">
                  {cat.category}
                </h2>

                <div className="space-y-3">
                  {filteredQuestions.map((item, idx) => {
                    const id = `${cat.category}-${idx}`;
                    const isOpen = openIndex === id;

                    return (
                      <div
                        key={id}
                        className="rounded-2xl border border-border bg-card overflow-hidden transition-all"
                      >
                        <button
                          onClick={() => toggle(id)}
                          className="flex w-full items-center justify-between p-5 text-left font-bold"
                        >
                          <span className="flex items-center gap-3">
                            <HelpCircle className="h-5 w-5 text-primary shrink-0" />
                            {item.q}
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${
                              isOpen ? "rotate-180 text-primary" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="border-t border-border/50 px-5 py-4 text-sm text-muted-foreground leading-relaxed"
                            >
                              {item.a}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
