"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImagePlus, Link as LinkIcon, Loader2, X, Info, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

interface ImageUploadProps {
  value: string[];
  onChange: (value: string[]) => void;
  onRemove: (value: string) => void;
  maxFiles?: number;
  type?: "product" | "banner";
}

/**
 * Client-side canvas image resize & compression function.
 * Auto-scales high-resolution images down to max 1200x1500px at 85% JPEG quality.
 */
async function processAndResizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 1200;
        const maxHeight = 1500;
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          if (width / height > maxWidth / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          return resolve(e.target?.result as string);
        }

        ctx.drawImage(img, 0, 0, width, height);
        const resizedDataUrl = canvas.toDataURL("image/jpeg", 0.85);
        resolve(resizedDataUrl);
      };
      img.onerror = () => reject(new Error("Failed to process image file"));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error("Failed to read image file"));
    reader.readAsDataURL(file);
  });
}

export function ImageUpload({
  value,
  onChange,
  onRemove,
  maxFiles = 5,
  type = "product",
}: ImageUploadProps) {
  const [loading, setLoading] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (value.length + files.length > maxFiles) {
      toast.error(`You can only upload up to ${maxFiles} images.`);
      return;
    }

    setLoading(true);
    const newUrls: string[] = [];

    try {
      // 1. Process & resize all files client-side first
      const processedDataUrls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const dataUrl = await processAndResizeImage(files[i]);
        processedDataUrls.push(dataUrl);
      }

      // 2. Try Cloudinary upload if configured
      let cloudinarySuccess = false;
      try {
        const res = await fetch("/api/upload");
        if (res.ok) {
          const { signature, timestamp, apiKey, cloudName } = await res.json();
          if (signature && apiKey && cloudName && !cloudName.includes("mock")) {
            for (const dataUrl of processedDataUrls) {
              const formData = new FormData();
              formData.append("file", dataUrl);
              formData.append("api_key", apiKey);
              formData.append("timestamp", timestamp.toString());
              formData.append("signature", signature);
              formData.append("folder", "boiz");

              const uploadRes = await fetch(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                { method: "POST", body: formData }
              );

              if (uploadRes.ok) {
                const data = await uploadRes.json();
                newUrls.push(data.secure_url);
              }
            }
            if (newUrls.length === files.length) {
              cloudinarySuccess = true;
            }
          }
        }
      } catch {
        // Fallback to optimized data URL if Cloudinary is unconfigured
      }

      // 3. Fallback to client-resized data URLs if Cloudinary was skipped or failed
      if (!cloudinarySuccess) {
        newUrls.length = 0;
        newUrls.push(...processedDataUrls);
      }

      onChange([...value, ...newUrls]);
      toast.success("Images optimized & added successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to process image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddUrl = () => {
    if (!urlInput.trim()) return;
    if (!urlInput.startsWith("http://") && !urlInput.startsWith("https://")) {
      toast.error("Please enter a valid image URL starting with http:// or https://");
      return;
    }
    if (value.length >= maxFiles) {
      toast.error(`Maximum ${maxFiles} images allowed.`);
      return;
    }
    onChange([...value, urlInput.trim()]);
    setUrlInput("");
    toast.success("Image URL added!");
  };

  return (
    <div className="space-y-4">
      {/* Recommended Resolution Notice */}
      <div className="rounded-2xl bg-muted/60 p-4 border text-xs space-y-1.5">
        <div className="flex items-center gap-1.5 font-semibold text-foreground text-sm">
          <Info className="h-4 w-4 text-primary shrink-0" />
          <span>Recommended Image Specifications</span>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          {type === "banner" ? (
            <>
              • <strong>Banner Resolution:</strong> 1920 × 800 px (Landscape 16:9 ratio).
            </>
          ) : (
            <>
              • <strong>Product Resolution:</strong> 1000 × 1250 px (4:5 Portrait) or 1000 × 1000 px (1:1 Square).
            </>
          )}
        </p>
        <p className="text-muted-foreground flex items-center gap-1">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
          <span>High-resolution photos are automatically resized & compressed to prevent upload failures.</span>
        </p>
      </div>

      {/* Uploaded Images Preview Grid */}
      <div className="flex flex-wrap gap-4">
        {value.map((url) => (
          <div
            key={url}
            className="relative h-[120px] w-[120px] overflow-hidden rounded-2xl border bg-muted group shadow-sm"
          >
            <Image
              src={url}
              alt="Uploaded image"
              fill
              className="object-cover"
              unoptimized={url.startsWith("data:")}
            />
            <button
              type="button"
              onClick={() => onRemove(url)}
              className="absolute right-2 top-2 rounded-full bg-destructive p-1.5 text-white shadow hover:scale-110 transition-transform"
              aria-label="Remove image"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Upload & URL Input Actions */}
      {value.length < maxFiles && (
        <div className="space-y-3">
          <div className="flex items-center gap-3 flex-wrap">
            <label className="cursor-pointer">
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleUpload}
                disabled={loading}
              />
              <span className="inline-flex h-11 items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm font-semibold hover:bg-muted transition-colors shadow-sm">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    Optimizing & Uploading...
                  </>
                ) : (
                  <>
                    <ImagePlus className="h-4 w-4 text-primary" />
                    Upload File ({value.length}/{maxFiles})
                  </>
                )}
              </span>
            </label>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowUrlInput(!showUrlInput)}
              className="rounded-full h-11 px-4 text-sm font-semibold"
            >
              <LinkIcon className="h-4 w-4 mr-2 text-muted-foreground" />
              {showUrlInput ? "Hide URL Input" : "Paste Image URL"}
            </Button>
          </div>

          {showUrlInput && (
            <div className="flex items-center gap-2 max-w-md">
              <Input
                placeholder="https://images.unsplash.com/photo-..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="rounded-xl text-sm"
              />
              <Button
                type="button"
                onClick={handleAddUrl}
                size="sm"
                className="rounded-xl shrink-0"
              >
                Add URL
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
