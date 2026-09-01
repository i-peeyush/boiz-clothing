"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { User, Mail, Phone, Calendar, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AccountProfilePage() {
  const { user, isLoaded } = useUser();
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [birthday, setBirthday] = useState("2000-01-01");
  const [gender, setGender] = useState("Unisex");
  const [saving, setSaving] = useState(false);

  if (!isLoaded) {
    return <div className="p-8 text-center">Loading profile...</div>;
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (user) {
        await user.update({
          firstName,
          lastName,
        });
      }
      toast.success("Profile updated successfully!");
    } catch (err: any) {
      toast.error(err?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
          Account Profile
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your personal details, sizing preferences, and contact info.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Profile Summary Card */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
              <User className="h-12 w-12" />
              <div className="absolute bottom-0 right-0 rounded-full bg-emerald-500 p-1 text-white shadow">
                <CheckCircle2 className="h-4 w-4" />
              </div>
            </div>
            <h2 className="text-xl font-bold">{user?.fullName || "BOIZ Member"}</h2>
            <p className="text-xs text-muted-foreground">{user?.primaryEmailAddress?.emailAddress}</p>

            <div className="mt-6 w-full space-y-2 rounded-xl bg-muted/50 p-4 text-left text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Tribe Status</span>
                <span className="font-bold text-primary flex items-center gap-1">
                  <Sparkles className="h-3 w-3" /> Gold Tier
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Verified Email</span>
                <span className="font-semibold text-emerald-600">Yes</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Country</span>
                <span className="font-semibold">India (IN)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Edit Form */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm md:col-span-2">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm font-medium focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="First Name"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm font-medium focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Last Name"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                <input
                  type="email"
                  disabled
                  value={user?.primaryEmailAddress?.emailAddress || ""}
                  className="w-full rounded-xl border bg-muted/40 pl-10 pr-4 py-2.5 text-sm font-medium text-muted-foreground cursor-not-allowed"
                />
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">Managed via Clerk Single Sign-On</p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Phone Number (for SMS Tracking & COD Verification)
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border bg-background pl-10 pr-4 py-2.5 text-sm font-medium focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Birthday (for Birthday Tribe Reward)
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                  <input
                    type="date"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                    className="w-full rounded-xl border bg-background pl-10 pr-4 py-2.5 text-sm font-medium focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Style Preference
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm font-medium focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Unisex">Streetwear / Unisex</option>
                  <option value="Men">Men / Oversized</option>
                  <option value="Women">Women / Crop & Boxy</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Button type="submit" disabled={saving} className="rounded-xl px-6 font-bold">
                {saving ? "Saving Changes..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
