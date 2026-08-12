"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { couponSchema } from "@/lib/validations";
import { createCoupon } from "@/lib/actions/orders";
import { toggleCoupon, deleteCoupon } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import { Plus, Trash2, Power, PowerOff } from "lucide-react";

type CouponFormData = z.infer<typeof couponSchema>;

interface CouponsClientProps {
  initialCoupons: {
    id: string;
    code: string;
    type: "PERCENTAGE" | "FIXED";
    value: any; // Decimal
    minOrderValue: any; // Decimal
    maxUses: number | null;
    usedCount: number;
    isActive: boolean;
    startsAt: Date | null;
    expiresAt: Date | null;
  }[];
}

export function CouponsClient({ initialCoupons }: CouponsClientProps) {
  const [coupons, setCoupons] = useState(initialCoupons);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(couponSchema),
    defaultValues: {
      type: "PERCENTAGE",
      isActive: true,
    },
  });

  const onSubmit = async (data: CouponFormData) => {
    setLoading(true);
    try {
      const newCoupon = await createCoupon(data);
      setCoupons((prev) => [
        {
          ...newCoupon,
          startsAt: newCoupon.startsAt ? new Date(newCoupon.startsAt) : null,
          expiresAt: newCoupon.expiresAt ? new Date(newCoupon.expiresAt) : null,
        },
        ...prev,
      ]);
      setShowAddForm(false);
      reset();
      toast.success("Coupon created!");
    } catch (err) {
      toast.error("Failed to create coupon. Code might already exist.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      const nextStatus = !currentStatus;
      await toggleCoupon(id, nextStatus);
      setCoupons((prev) =>
        prev.map((c) => (c.id === id ? { ...c, isActive: nextStatus } : c))
      );
      toast.success(nextStatus ? "Coupon activated" : "Coupon deactivated");
    } catch {
      toast.error("Failed to toggle coupon");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this coupon?")) return;
    try {
      await deleteCoupon(id);
      setCoupons((prev) => prev.filter((c) => c.id !== id));
      toast.success("Coupon deleted");
    } catch {
      toast.error("Failed to delete coupon");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setShowAddForm(!showAddForm)}>
          <Plus className="mr-2 h-4 w-4" /> Add Coupon
        </Button>
      </div>

      {showAddForm && (
        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle>Add New Coupon</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="code">Coupon Code</Label>
                  <Input
                    id="code"
                    {...register("code")}
                    placeholder="e.g. TRIBE50"
                  />
                  {errors.code && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.code.message?.toString()}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="type">Coupon Type</Label>
                  <select
                    id="type"
                    {...register("type")}
                    className="flex h-11 w-full rounded-full border border-input bg-background px-4 py-2 text-sm"
                  >
                    <option value="PERCENTAGE">Percentage (%)</option>
                    <option value="FIXED">Fixed Amount (₹)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="value">Discount Value</Label>
                  <Input
                    id="value"
                    type="number"
                    step="0.01"
                    {...register("value")}
                    placeholder="e.g. 10 or 150"
                  />
                  {errors.value && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.value.message?.toString()}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="minOrderValue">Min Order Value (₹)</Label>
                  <Input
                    id="minOrderValue"
                    type="number"
                    step="0.01"
                    {...register("minOrderValue")}
                    placeholder="e.g. 999"
                  />
                </div>
                <div>
                  <Label htmlFor="maxUses">Max Uses</Label>
                  <Input
                    id="maxUses"
                    type="number"
                    {...register("maxUses")}
                    placeholder="Unlimited if empty"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startsAt">Starts At (Optional)</Label>
                  <Input id="startsAt" type="datetime-local" {...register("startsAt")} />
                </div>
                <div>
                  <Label htmlFor="expiresAt">Expires At (Optional)</Label>
                  <Input id="expiresAt" type="datetime-local" {...register("expiresAt")} />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Creating..." : "Save Coupon"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="overflow-x-auto rounded-3xl border">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left">Code</th>
              <th className="px-4 py-3 text-left">Type</th>
              <th className="px-4 py-3 text-left">Value</th>
              <th className="px-4 py-3 text-left">Uses</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((coupon) => (
              <tr key={coupon.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-mono font-bold">{coupon.code}</td>
                <td className="px-4 py-3 capitalize">{coupon.type.toLowerCase()}</td>
                <td className="px-4 py-3">
                  {coupon.type === "PERCENTAGE"
                    ? `${coupon.value}%`
                    : formatPrice(Number(coupon.value))}
                </td>
                <td className="px-4 py-3">
                  {coupon.usedCount}
                  {coupon.maxUses ? ` / ${coupon.maxUses}` : ""}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-semibold ${
                      coupon.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {coupon.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleToggle(coupon.id, coupon.isActive)}
                    >
                      {coupon.isActive ? (
                        <PowerOff className="h-4 w-4 text-orange-600" />
                      ) : (
                        <Power className="h-4 w-4 text-green-600" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10"
                      onClick={() => handleDelete(coupon.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}

            {coupons.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No coupons found. Click &quot;Add Coupon&quot; to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
