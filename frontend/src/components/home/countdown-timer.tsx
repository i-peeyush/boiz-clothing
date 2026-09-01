"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, Flame } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CountdownTimer({ dropName = "ANIME CYBER DROP 2.0", targetDate = new Date(Date.now() + 86400000 * 3) }: { dropName?: string; targetDate?: Date }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = targetDate.getTime() - new Date().getTime();
      if (diff <= 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-primary via-indigo-600 to-accent p-6 sm:p-8 text-white rounded-3xl shadow-2xl">
      <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Flame className="h-4 w-4 text-pink-300 animate-pulse" />
            Limited Drop Countdown
          </div>
          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight uppercase">
            {dropName}
          </h2>
          <p className="mt-1 text-sm text-blue-100 font-medium">
            Exclusive piece drop. Once it sells out, it’s gone forever.
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {[
            { label: "DAYS", value: timeLeft.days },
            { label: "HOURS", value: timeLeft.hours },
            { label: "MINS", value: timeLeft.minutes },
            { label: "SECS", value: timeLeft.seconds },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 1 }}
              className="flex flex-col items-center justify-center bg-black/40 backdrop-blur-md rounded-2xl w-16 h-20 sm:w-20 sm:h-24 border border-white/10"
            >
              <span className="text-2xl sm:text-4xl font-black text-white">
                {String(item.value).padStart(2, "0")}
              </span>
              <span className="text-[10px] font-bold text-pink-200 tracking-wider">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        <Link href="/collections/anime">
          <Button size="lg" className="bg-white text-primary hover:bg-pink-100 font-bold rounded-2xl shadow-xl transition-all duration-300 hover:scale-105">
            <Zap className="mr-2 h-5 w-5 text-primary" />
            GET EARLY ACCESS
          </Button>
        </Link>
      </div>
    </div>
  );
}
