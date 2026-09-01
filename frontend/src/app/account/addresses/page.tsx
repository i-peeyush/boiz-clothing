"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Home, CheckCircle2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { addressesApi } from "@/lib/api";
import { useAddresses, useCreateAddress, useUpdateAddress, useDeleteAddress, useSetDefaultAddress } from "@/hooks/useApi";
import { toast } from "sonner";

const addressFields = [
  { name: "label", label: "Label", type: "text", placeholder: "Home, Work, etc." },
  { name: "fullName", label: "Full Name", type: "text", placeholder: "John Doe" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+91 98765 43210" },
  { name: "line1", label: "Address Line 1", type: "text", placeholder: "House No, Street, Area" },
  { name: "line2", label: "Address Line 2", type: "text", placeholder: "Landmark, Colony (Optional)" },
  { name: "city", label: "City", type: "text", placeholder: "Mumbai" },
  { name: "state", label: "State", type: "text", placeholder: "Maharashtra" },
  { name: "postalCode", label: "Postal Code", type: "text", placeholder: "400001" },
  { name: "country", label: "Country", type: "text", placeholder: "IN" },
];

export default function AddressesPage() {
  const router = useRouter();
  const { data: addressesData, isLoading, refetch } = useAddresses();
  const addresses = (addressesData as any[]) || [];
  const createAddress = useCreateAddress();
  const updateAddress = useUpdateAddress();
  const deleteAddress = useDeleteAddress();
  const setDefaultAddress = useSetDefaultAddress();

  const [open, setOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<any | null>(null);
  const [formData, setFormData] = useState({
    label: "",
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "IN",
    isDefault: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAddress) {
        await updateAddress.mutateAsync({ id: editingAddress.id, data: formData });
        toast.success("Address updated");
      } else {
        await createAddress.mutateAsync(formData);
        toast.success("Address added");
      }
      setOpen(false);
      setEditingAddress(null);
      resetForm();
      refetch();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleEdit = (address: any) => {
    setEditingAddress(address);
    setFormData({
      label: address.label,
      fullName: address.fullName,
      phone: address.phone,
      line1: address.line1,
      line2: address.line2 ?? "",
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      country: address.country,
      isDefault: address.isDefault,
    });
    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this address?")) {
      try {
        await deleteAddress.mutateAsync(id);
        toast.success("Address deleted");
        refetch();
      } catch {
        toast.error("Failed to delete address");
      }
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      await setDefaultAddress.mutateAsync(id);
      toast.success("Default address updated");
      refetch();
    } catch {
      toast.error("Failed to set default address");
    }
  };

  const resetForm = () => {
    setFormData({
      label: "",
      fullName: "",
      phone: "",
      line1: "",
      line2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "IN",
      isDefault: false,
    });
  };

  const handleOpenCreate = () => {
    setEditingAddress(null);
    resetForm();
    setOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-4xl font-black uppercase tracking-tight">
              Addresses
            </h1>
            <p className="mt-2 text-muted-foreground">
              Manage your shipping addresses for faster checkout
            </p>
          </div>
          <Button onClick={handleOpenCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Add Address
          </Button>
        </div>
      </motion.div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div key={i} className="animate-pulse rounded-2xl border bg-card p-6">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-4" />
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded" />
              </div>
            </motion.div>
          ))}
        </div>
      ) : addresses && addresses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border bg-card p-12 text-center"
        >
          <MapPin className="mx-auto h-16 w-16 text-muted-foreground/50" />
          <h2 className="mt-4 font-bold text-lg">No addresses saved</h2>
          <p className="mt-2 text-muted-foreground">Add an address for faster checkout</p>
          <Button onClick={handleOpenCreate} className="mt-4">
            <Plus className="h-4 w-4 mr-2" />
            Add Address
          </Button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {addresses.map((address, i) => (
            <motion.div
              key={address.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border bg-card p-6 relative"
            >
              {address.isDefault && (
                <div className="absolute top-4 right-4 flex items-center gap-1 text-sm font-medium text-primary">
                  <CheckCircle2 className="h-3 w-3" />
                  Default
                </div>
              )}
              <div className="space-y-2">
                <p className="font-medium">{address.fullName}</p>
                <p className="text-sm text-muted-foreground">{address.label}</p>
                <p className="text-sm">{address.phone}</p>
                <p className="text-sm whitespace-pre-line">
                  {address.line1}
                  {address.line2 && `, ${address.line2}`}
                  <br />
                  {address.city}, {address.state} {address.postalCode}
                  <br />
                  {address.country}
                </p>
              </div>
              <div className="mt-4 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEdit(address)}
                >
                  Edit
                </Button>
                {!address.isDefault && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleSetDefault(address.id)}
                  >
                    Set Default
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10"
                  onClick={() => handleDelete(address.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="hidden">
            Add Address
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingAddress ? "Edit Address" : "Add New Address"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 py-4">
            {addressFields.map((field) => (
              <div key={field.name} className="space-y-1.5">
                <Label htmlFor={field.name}>{field.label}</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={String(formData[field.name as keyof typeof formData] ?? "")}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.name]: e.target.value })
                  }
                  required={field.name !== "line2"}
                />
              </div>
            ))}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isDefault"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                className="rounded border-input"
              />
              <Label htmlFor="isDefault" className="text-sm">
                Set as default address
              </Label>
            </div>
            <div className="flex gap-2 pt-4">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                {editingAddress ? "Update" : "Save"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}