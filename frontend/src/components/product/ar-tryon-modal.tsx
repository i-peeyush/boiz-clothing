"use client";

import { useState } from "react";
import { Camera, Sparkles, X, RefreshCw } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function ARTryOnModal({ productName, productImage }: { productName: string; productImage: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full rounded-2xl border-primary/30 text-primary font-bold hover:bg-primary/10">
          <Camera className="mr-2 h-4 w-4" />
          VIRTUAL AR TRY-ON (BETA)
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-stone-950 text-white border-stone-800 rounded-3xl p-6">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-black uppercase">
            <Sparkles className="h-5 w-5 text-pink-400" />
            AR Virtual Fitting Room
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="relative aspect-[3/4] bg-stone-900 rounded-2xl overflow-hidden border border-stone-800 flex flex-col items-center justify-center text-center p-6">
            {!cameraActive ? (
              <div className="space-y-4">
                <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto text-primary animate-pulse">
                  <Camera className="h-10 w-10" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-stone-200">See How {productName} Fits You</h3>
                  <p className="text-xs text-stone-400 mt-1">
                    Allow camera access to map the 3D drop silhouette on your body in real time.
                  </p>
                </div>
                <Button onClick={() => setCameraActive(true)} className="bg-primary hover:bg-primary/90 rounded-xl text-xs font-bold px-6">
                  Enable Camera AR
                </Button>
              </div>
            ) : (
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                <div className="absolute inset-0 bg-stone-800/80 flex items-center justify-center">
                  <p className="text-sm font-semibold text-pink-300 animate-pulse">
                    🎥 Mapping 3D Streetwear Mesh onto Camera Stream...
                  </p>
                </div>
                <Button onClick={() => setCameraActive(false)} size="sm" variant="ghost" className="absolute top-2 right-2 text-stone-400">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          <div className="bg-stone-900 p-3 rounded-xl border border-stone-800 text-xs text-stone-400 text-center">
            💡 Pro-Tip: Stand 3 feet away from your phone or webcam in well-lit lighting.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
