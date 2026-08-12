"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Drop is 5 days, 4 hours from now
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 5);
    targetDate.setHours(targetDate.getHours() + 4);

    const interval = setInterval(() => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference <= 0) {
        clearInterval(interval);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-black border-y border-white/10 text-white select-none">
      <div className="flex items-center gap-2 mb-3">
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
        <span className="font-display text-xs font-black uppercase tracking-[0.2em] text-accent">
          Next Limited Drop Countdown
        </span>
      </div>
      <div className="flex gap-4">
        {timeBlocks.map((block) => (
          <div key={block.label} className="flex flex-col items-center">
            <motion.div
              key={block.value}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-900 border border-white/5 font-display text-2xl font-black md:h-20 md:w-20 md:text-3xl"
            >
              {String(block.value).padStart(2, "0")}
            </motion.div>
            <span className="mt-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
              {block.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
