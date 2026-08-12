"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isLoadedBefore = sessionStorage.getItem("boiz-loaded");
    if (isLoadedBefore) {
      setVisible(false);
      return;
    }

    if (!containerRef.current || !textRef.current) return;

    const timeline = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("boiz-loaded", "true");
        setVisible(false);
      },
    });

    // Animate letters and subtitle
    timeline
      .fromTo(
        ".load-char",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "back.out(2)" }
      )
      .fromTo(
        ".load-sub",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.2"
      )
      .to(containerRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        duration: 1,
        delay: 0.8,
        ease: "power4.inOut",
      });
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-white"
      style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
    >
      <div ref={textRef} className="text-center">
        <h1 className="font-display text-6xl font-black uppercase tracking-tighter sm:text-8xl">
          {"BOIZ".split("").map((char, i) => (
            <span
              key={i}
              className="load-char inline-block"
              style={{ display: "inline-block" }}
            >
              {char}
            </span>
          ))}
        </h1>
        <p className="load-sub mt-4 font-display text-sm font-semibold tracking-[0.25em] text-accent uppercase">
          Find Your Tribe.
        </p>
      </div>
    </div>
  );
}
