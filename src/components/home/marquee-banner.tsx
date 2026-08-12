"use client";

const items = [
  "BOIZ CLOTHING",
  "FIND YOUR TRIBE",
  "STREETWEAR",
  "NEW DROPS",
  "LIMITED EDITION",
  "PREMIUM FITS",
  "GEN Z ENERGY",
];

export function MarqueeBanner() {
  const repeated = [...items, ...items];

  return (
    <div
      className="overflow-hidden border-y border-border bg-primary py-4"
      aria-hidden="true"
    >
      <div className="marquee flex whitespace-nowrap">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="mx-8 text-sm font-black uppercase tracking-widest text-primary-foreground"
          >
            {item} ✦
          </span>
        ))}
      </div>
    </div>
  );
}
