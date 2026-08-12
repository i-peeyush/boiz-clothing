"use client";

import { useState } from "react";
import { updateSiteSettings } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

interface SettingsFormProps {
  settings: {
    siteName: string;
    tagline: string;
    primaryColor: string;
    accentColor: string;
    backgroundColor: string;
    heroTitle: string | null;
    heroSubtitle: string | null;
    heroCtaText: string | null;
    heroCtaLink: string | null;
    seoTitle: string | null;
    seoDescription: string | null;
    instagramUrl: string | null;
    youtubeUrl: string | null;
  };
}

export function SettingsForm({ settings }: SettingsFormProps) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);

    try {
      await updateSiteSettings({
        siteName: form.get("siteName") as string,
        tagline: form.get("tagline") as string,
        primaryColor: form.get("primaryColor") as string,
        accentColor: form.get("accentColor") as string,
        backgroundColor: form.get("backgroundColor") as string,
        heroTitle: form.get("heroTitle") as string,
        heroSubtitle: form.get("heroSubtitle") as string,
        heroCtaText: form.get("heroCtaText") as string,
        heroCtaLink: form.get("heroCtaLink") as string,
        seoTitle: form.get("seoTitle") as string,
        seoDescription: form.get("seoDescription") as string,
      });
      toast.success("Settings saved!");
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Brand Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="siteName">Site Name</Label>
            <Input id="siteName" name="siteName" defaultValue={settings.siteName} />
          </div>
          <div>
            <Label htmlFor="tagline">Tagline</Label>
            <Input id="tagline" name="tagline" defaultValue={settings.tagline} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="primaryColor">Primary Color</Label>
              <Input id="primaryColor" name="primaryColor" type="color" defaultValue={settings.primaryColor} />
            </div>
            <div>
              <Label htmlFor="accentColor">Accent Color</Label>
              <Input id="accentColor" name="accentColor" type="color" defaultValue={settings.accentColor} />
            </div>
            <div>
              <Label htmlFor="backgroundColor">Background</Label>
              <Input id="backgroundColor" name="backgroundColor" type="color" defaultValue={settings.backgroundColor} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Homepage Hero</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="heroTitle">Hero Title</Label>
            <Input id="heroTitle" name="heroTitle" defaultValue={settings.heroTitle ?? ""} />
          </div>
          <div>
            <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
            <Input id="heroSubtitle" name="heroSubtitle" defaultValue={settings.heroSubtitle ?? ""} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="heroCtaText">CTA Text</Label>
              <Input id="heroCtaText" name="heroCtaText" defaultValue={settings.heroCtaText ?? ""} />
            </div>
            <div>
              <Label htmlFor="heroCtaLink">CTA Link</Label>
              <Input id="heroCtaLink" name="heroCtaLink" defaultValue={settings.heroCtaLink ?? ""} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>SEO</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="seoTitle">SEO Title</Label>
            <Input id="seoTitle" name="seoTitle" defaultValue={settings.seoTitle ?? ""} />
          </div>
          <div>
            <Label htmlFor="seoDescription">SEO Description</Label>
            <textarea
              id="seoDescription"
              name="seoDescription"
              defaultValue={settings.seoDescription ?? ""}
              rows={3}
              className="flex w-full rounded-2xl border border-input bg-background px-4 py-2 text-sm"
            />
          </div>
        </CardContent>
      </Card>

      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save Settings"}
      </Button>
    </form>
  );
}
