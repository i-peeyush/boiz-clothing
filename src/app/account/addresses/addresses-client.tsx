"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addressSchema, type AddressInput } from "@/lib/validations";
import {
  createAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "@/lib/actions/addresses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { MapPin, Plus, Trash2, Edit3, Check } from "lucide-react";

interface AddressesClientProps {
  initialAddresses: {
    id: string;
    label: string;
    fullName: string;
    phone: string;
    line1: string;
    line2: string | null;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    isDefault: boolean;
  }[];
}

export function AddressesClient({ initialAddresses }: AddressesClientProps) {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [isEditing, setIsEditing] = useState<string | null>(null); // 'new' or addressId
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      label: "Home",
      country: "IN",
      isDefault: false,
    },
  });

  const onSubmit = async (data: AddressInput) => {
    setLoading(true);
    try {
      if (isEditing === "new") {
        const newAddr = await createAddress(data);
        setAddresses((prev) =>
          data.isDefault
            ? [
                { ...newAddr, line2: newAddr.line2 ?? null },
                ...prev.map((a) => ({ ...a, isDefault: false })),
              ]
            : [...prev, { ...newAddr, line2: newAddr.line2 ?? null }]
        );
        toast.success("Address added!");
      } else if (isEditing) {
        const updated = await updateAddress(isEditing, data);
        setAddresses((prev) =>
          prev.map((a) =>
            a.id === isEditing
              ? { ...updated, line2: updated.line2 ?? null }
              : data.isDefault
              ? { ...a, isDefault: false }
              : a
          )
        );
        toast.success("Address updated!");
      }
      setIsEditing(null);
      reset();
    } catch {
      toast.error("Failed to save address");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (addr: typeof addresses[0]) => {
    setIsEditing(addr.id);
    setValue("label", addr.label);
    setValue("fullName", addr.fullName);
    setValue("phone", addr.phone);
    setValue("line1", addr.line1);
    setValue("line2", addr.line2 ?? undefined);
    setValue("city", addr.city);
    setValue("state", addr.state);
    setValue("postalCode", addr.postalCode);
    setValue("country", addr.country);
    setValue("isDefault", addr.isDefault);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this address?")) return;
    try {
      await deleteAddress(id);
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      toast.success("Address deleted");
    } catch {
      toast.error("Failed to delete address");
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      await setDefaultAddress(id);
      setAddresses((prev) =>
        prev.map((a) => ({ ...a, isDefault: a.id === id }))
      );
      toast.success("Default address updated");
    } catch {
      toast.error("Failed to set default address");
    }
  };

  return (
    <div className="space-y-6">
      {isEditing === null && (
        <div className="flex justify-end">
          <Button
            onClick={() => {
              setIsEditing("new");
              reset();
            }}
          >
            <Plus className="mr-2 h-4 w-4" /> Add Address
          </Button>
        </div>
      )}

      {isEditing !== null && (
        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle>
              {isEditing === "new" ? "Add New Address" : "Edit Address"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="label">Address Label (e.g. Home, Work)</Label>
                  <Input id="label" {...register("label")} />
                  {errors.label && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.label.message?.toString()}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" {...register("fullName")} />
                  {errors.fullName && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.fullName.message?.toString()}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" {...register("phone")} />
                  {errors.phone && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.phone.message?.toString()}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input id="postalCode" {...register("postalCode")} />
                  {errors.postalCode && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.postalCode.message?.toString()}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="line1">Address Line 1</Label>
                <Input id="line1" {...register("line1")} />
                {errors.line1 && (
                  <p className="text-xs text-destructive mt-1">
                    {errors.line1.message?.toString()}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="line2">Address Line 2 (Optional)</Label>
                <Input id="line2" {...register("line2")} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input id="city" {...register("city")} />
                  {errors.city && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.city.message?.toString()}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input id="state" {...register("state")} />
                  {errors.state && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.state.message?.toString()}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isDefault"
                  {...register("isDefault")}
                  className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <Label htmlFor="isDefault">Set as default address</Label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditing(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Address"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {addresses.map((addr) => (
          <Card
            key={addr.id}
            className={`rounded-3xl border-2 transition-all ${
              addr.isDefault
                ? "border-primary bg-primary/5"
                : "border-border hover:border-muted-foreground/30"
            }`}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <MapPin className="h-5 w-5 text-primary" />
                {addr.label}
              </CardTitle>
              {addr.isDefault && (
                <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  <Check className="h-3 w-3" /> Default
                </span>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm space-y-1 text-muted-foreground">
                <p className="font-semibold text-foreground">{addr.fullName}</p>
                <p>{addr.line1}</p>
                {addr.line2 && <p>{addr.line2}</p>}
                <p>
                  {addr.city}, {addr.state} - {addr.postalCode}
                </p>
                <p>Phone: {addr.phone}</p>
              </div>

              <div className="flex gap-2 pt-2">
                {!addr.isDefault && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSetDefault(addr.id)}
                  >
                    Set default
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(addr)}
                >
                  <Edit3 className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10"
                  onClick={() => handleDelete(addr.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {addresses.length === 0 && isEditing === null && (
          <div className="col-span-2 py-16 text-center text-muted-foreground border-2 border-dashed rounded-3xl">
            <MapPin className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <p className="mt-4">No saved addresses found</p>
            <Button
              className="mt-4"
              variant="outline"
              onClick={() => setIsEditing("new")}
            >
              Add your first address
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
