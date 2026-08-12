"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX, Play, Pause, ShoppingBag } from "lucide-react";
import Link from "next/link";

const reels = [
  {
    id: 1,
    title: "Oversized Tee styling tip",
    video: "https://assets.mixkit.co/videos/preview/mixkit-young-man-wearing-hoodie-and-sneakers-walking-in-studio-40292-large.mp4",
    productLink: "/products/boiz-oversized-tribe-tee",
    productName: "Oversized Tribe Tee",
    price: "₹1,299",
  },
  {
    id: 2,
    title: "Streetwear outfit of the day",
    video: "https://assets.mixkit.co/videos/preview/mixkit-woman-in-cool-streetwear-outfit-walking-in-front-of-wall-42217-large.mp4",
    productLink: "/products/street-cargo-pants",
    productName: "Street Cargo Pants",
    price: "₹1,899",
  },
  {
    id: 3,
    title: "Essential Cap drop is live!",
    video: "https://assets.mixkit.co/videos/preview/mixkit-man-with-cap-posing-coolly-in-black-outfit-40332-large.mp4",
    productLink: "/products/boiz-essential-cap",
    productName: "BOIZ Essential Cap",
    price: "₹699",
  },
];

export function TikTokCarousel() {
  const [activeReel, setActiveReel] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handlePlayPause = (idx: number) => {
    const video = videoRefs.current[idx];
    if (!video) return;

    if (playing) {
      video.pause();
      setPlaying(false);
    } else {
      video.play().catch(() => {});
      setPlaying(true);
    }
  };

  const handleNext = () => {
    // Pause current video
    videoRefs.current[activeReel]?.pause();

    const nextIdx = (activeReel + 1) % reels.length;
    setActiveReel(nextIdx);
    setPlaying(true);

    // Play next video
    setTimeout(() => {
      const nextVideo = videoRefs.current[nextIdx];
      if (nextVideo) {
        nextVideo.currentTime = 0;
        nextVideo.play().catch(() => {});
      }
    }, 100);
  };

  return (
    <section className="py-20 bg-muted/40" aria-labelledby="reels-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Tribal Reels
          </span>
          <h2 id="reels-heading" className="font-display text-4xl font-black uppercase mt-2">
            BOIZ TV
          </h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Watch our reels, catch the vibe, and shop the fits instantly.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="relative aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-3xl bg-black shadow-2xl">
            <video
              ref={(el) => {
                videoRefs.current[activeReel] = el;
              }}
              src={reels[activeReel].video}
              loop
              muted={muted}
              autoPlay
              playsInline
              onClick={() => handlePlayPause(activeReel)}
              className="h-full w-full object-cover cursor-pointer"
            />

            {/* Top Control Bar */}
            <div className="absolute left-0 right-0 top-0 flex justify-between p-4 z-10">
              <Button
                variant="glass"
                size="icon"
                className="rounded-full h-8 w-8"
                onClick={() => setMuted(!muted)}
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <div className="rounded-full bg-black/45 px-3 py-1 text-[10px] font-black text-white backdrop-blur-md">
                {activeReel + 1} / {reels.length}
              </div>
            </div>

            {/* Video overlay overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 text-white flex flex-col justify-end gap-3 z-10 pointer-events-none">
              <p className="text-sm font-semibold">{reels[activeReel].title}</p>

              <div className="flex items-center justify-between gap-4 pointer-events-auto">
                <div className="flex-1 rounded-2xl bg-white/10 p-3 backdrop-blur-md border border-white/15">
                  <p className="text-xs font-bold truncate">{reels[activeReel].productName}</p>
                  <p className="text-xs text-accent font-black">{reels[activeReel].price}</p>
                </div>
                <Link href={reels[activeReel].productLink}>
                  <Button size="icon" variant="accent" className="rounded-full h-11 w-11 shadow-lg shrink-0">
                    <ShoppingBag className="h-5 w-5" />
                  </Button>
                </Link>
              </div>

              <Button
                variant="glass"
                size="sm"
                className="w-full mt-2 pointer-events-auto"
                onClick={handleNext}
              >
                Next Reel →
              </Button>
            </div>

            {/* Play/Pause state indicators */}
            {!playing && (
              <div
                className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none"
                aria-hidden="true"
              >
                <div className="rounded-full bg-black/60 p-4 text-white">
                  <Play className="h-8 w-8 fill-white" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
