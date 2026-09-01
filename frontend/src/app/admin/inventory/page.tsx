"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "@/lib/api";
import { Boxes, AlertTriangle, CheckCircle, Search, Edit3, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AdminInventoryPage() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [editingVariantId, setEditingVariantId] = useState<string | null>(null);
  const [editStock, setEditStock] = useState<number>(0);
  const [filterLowStock, setFilterLowStock] = useState(false);

  const { data: inventory = [], isLoading } = useQuery({
    queryKey: ["admin-inventory"],
    queryFn: async () => {
      try {
        const res = await adminApi.getInventory();
        return (res as any[]) || [];
      } catch {
        return [];
      }
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ variantId, stock }: { variantId: string; stock: number }) => {
      return adminApi.updateInventory(variantId, stock);
    },
    onSuccess: () => {
      toast.success("Stock updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-inventory"] });
      setEditingVariantId(null);
    },
    onError: (err: any) => {
      toast.error(err?.message || "Failed to update stock");
    },
  });

  const filtered = inventory.filter((item: any) => {
    const matchesSearch =
      item.product?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.size?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.color?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterLowStock) {
      return matchesSearch && item.stock <= (item.product?.lowStockThreshold || 5);
    }
    return matchesSearch;
  });

  const lowStockCount = inventory.filter(
    (item: any) => item.stock <= (item.product?.lowStockThreshold || 5)
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Inventory & Stock Manager
          </h1>
          <p className="text-sm text-muted-foreground">
            Live SKU inventory, safety stock thresholds, and instant adjustments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant={filterLowStock ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterLowStock(!filterLowStock)}
            className="rounded-xl flex items-center gap-1.5"
          >
            <AlertTriangle className="h-4 w-4" />
            Low Stock Only ({lowStockCount})
          </Button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by product, SKU, size, or color..."
          className="w-full rounded-xl border bg-card pl-10 pr-4 py-2.5 text-sm font-medium focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      {/* Inventory Table */}
      <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted/40 text-xs font-bold uppercase text-muted-foreground">
            <tr>
              <th className="px-6 py-4">Product & SKU</th>
              <th className="px-6 py-4">Variant</th>
              <th className="px-6 py-4">Current Stock</th>
              <th className="px-6 py-4">Stock Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-muted-foreground">
                  Loading inventory...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-muted-foreground">
                  No inventory items match your search.
                </td>
              </tr>
            ) : (
              filtered.map((item: any) => {
                const isLow = item.stock <= (item.product?.lowStockThreshold || 5);
                const isEditing = editingVariantId === item.id;

                return (
                  <tr key={item.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-foreground">{item.product?.name || "Product"}</div>
                      <div className="font-mono text-xs text-muted-foreground">{item.sku}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border bg-muted/30 px-2.5 py-1 text-xs font-semibold">
                        {item.color} / {item.size}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {isEditing ? (
                        <input
                          type="number"
                          min="0"
                          value={editStock}
                          onChange={(e) => setEditStock(parseInt(e.target.value) || 0)}
                          className="w-24 rounded-lg border bg-background px-3 py-1 text-sm font-bold focus:border-primary focus:outline-none"
                          autoFocus
                        />
                      ) : (
                        <span className="font-bold text-base">{item.stock}</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {item.stock === 0 ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700">
                          Out of Stock
                        </span>
                      ) : isLow ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                          <AlertTriangle className="h-3 w-3" /> Low Stock (≤{item.product?.lowStockThreshold || 5})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                          <CheckCircle className="h-3 w-3" /> In Stock
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {isEditing ? (
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            onClick={() => updateMutation.mutate({ variantId: item.id, stock: editStock })}
                            disabled={updateMutation.isPending}
                            className="rounded-lg h-8 px-3"
                          >
                            <Save className="h-3.5 w-3.5 mr-1" /> Save
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setEditingVariantId(null)}
                            className="rounded-lg h-8 px-2"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingVariantId(item.id);
                            setEditStock(item.stock);
                          }}
                          className="rounded-lg h-8 px-3"
                        >
                          <Edit3 className="h-3.5 w-3.5 mr-1.5" /> Adjust
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
