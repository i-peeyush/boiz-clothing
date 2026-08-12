"use client";

import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Camera, RefreshCw, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

interface ARTryOnProps {
  productName: string;
  productImage: string;
}

export function ARTryOn({ productName, productImage }: ARTryOnProps) {
  const [open, setOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [scale, setScale] = useState(1);
  const [offsetY, setOffsetY] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (open) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [open]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch {
      toast.error("Camera access denied or unavailable. Showing mirror placeholder.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  return (
    <>
      <Button variant="outline" className="w-full flex items-center gap-2" onClick={() => setOpen(true)}>
        <Camera className="h-4 w-4" /> AR Try-On (Beta)
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl rounded-3xl overflow-hidden p-0 border-none bg-black">
          <DialogHeader className="p-6 pb-2 text-white">
            <DialogTitle>AR Try-On Mirror</DialogTitle>
            <p className="text-xs text-white/60">Align your camera to preview {productName}.</p>
          </DialogHeader>

          <div className="relative aspect-video w-full bg-neutral-900 flex items-center justify-center overflow-hidden">
            {stream ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="h-full w-full object-cover scale-x-[-1]"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white/50 bg-neutral-950">
                <Camera className="h-12 w-12 mb-2 animate-pulse" />
                <p className="text-sm">Mirror Feed Unavailable</p>
              </div>
            )}

            {/* Floating Product overlay */}
            <div
              className="absolute pointer-events-auto cursor-move flex items-center justify-center"
              style={{
                transform: `translateY(${offsetY}px) scale(${scale})`,
                transition: "transform 0.1s ease-out",
              }}
            >
              <Image
                src={productImage}
                alt="AR overlay item"
                width={200}
                height={200}
                className="object-contain opacity-85 select-none pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
              />
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2 z-10 px-4">
              <Button
                variant="glass"
                size="sm"
                className="rounded-full"
                onClick={() => setScale((prev) => Math.max(0.5, prev - 0.1))}
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                variant="glass"
                size="sm"
                className="rounded-full"
                onClick={() => setScale((prev) => Math.min(2.0, prev + 0.1))}
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button
                variant="glass"
                size="sm"
                className="rounded-full text-xs font-bold"
                onClick={() => setOffsetY((prev) => prev - 15)}
              >
                Move Up
              </Button>
              <Button
                variant="glass"
                size="sm"
                className="rounded-full text-xs font-bold"
                onClick={() => setOffsetY((prev) => prev + 15)}
              >
                Move Down
              </Button>
              <Button
                variant="glass"
                size="sm"
                className="rounded-full text-xs font-bold text-destructive"
                onClick={() => {
                  setScale(1);
                  setOffsetY(0);
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
