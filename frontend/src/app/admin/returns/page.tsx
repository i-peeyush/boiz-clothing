"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "@/lib/api";
import { RotateCcw, CheckCircle, XCircle, Clock, PackageCheck, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AdminReturnsPage() {
  const queryClient = useQueryClient();
  const [selectedReturn, setSelectedReturn] = useState<any | null>(null);
  const [adminNotes, setAdminNotes] = useState("");

  const { data: returns = [], isLoading } = useQuery({
    queryKey: ["admin-returns"],
    queryFn: async () => {
      try {
        const res = await adminApi.getReturns();
        return (res as any[]) || [];
      } catch {
        return [];
      }
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ returnId, status, notes }: { returnId: string; status: string; notes?: string }) => {
      return adminApi.updateReturnStatus(returnId, status, notes);
    },
    onSuccess: () => {
      toast.success("Return status updated");
      queryClient.invalidateQueries({ queryKey: ["admin-returns"] });
      setSelectedReturn(null);
    },
    onError: (err: any) => {
      toast.error(err?.message || "Failed to update return");
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
          Returns & Refund Approvals
        </h1>
        <p className="text-sm text-muted-foreground">
          Review customer return requests, approve exchanges, or issue direct payment refunds.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted/40 text-xs font-bold uppercase text-muted-foreground">
            <tr>
              <th className="px-6 py-4">Return ID & Order</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Reason & Details</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-muted-foreground">
                  Loading return requests...
                </td>
              </tr>
            ) : returns.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-muted-foreground">
                  No return requests submitted yet.
                </td>
              </tr>
            ) : (
              returns.map((ret: any) => (
                <tr key={ret.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-foreground">Return #{ret.id.substring(0, 8)}</div>
                    <div className="font-mono text-xs text-muted-foreground">
                      Order: {ret.order?.orderNumber || ret.orderId}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold">
                      {ret.order?.user?.firstName || "Customer"} {ret.order?.user?.lastName || ""}
                    </div>
                    <div className="text-xs text-muted-foreground">{ret.order?.user?.email || ret.order?.guestEmail}</div>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <div className="font-medium text-xs text-foreground line-clamp-2">{ret.reason}</div>
                    {ret.notes && (
                      <div className="mt-1 text-[11px] text-muted-foreground italic">Note: {ret.notes}</div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                      ret.status === "APPROVED"
                        ? "bg-emerald-50 text-emerald-700"
                        : ret.status === "REJECTED"
                        ? "bg-rose-50 text-rose-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      {ret.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          updateMutation.mutate({
                            returnId: ret.id,
                            status: "APPROVED",
                            notes: "Approved for courier pickup & inspection",
                          })
                        }
                        disabled={updateMutation.isPending || ret.status === "APPROVED"}
                        className="rounded-lg h-8 px-3 text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                      >
                        <CheckCircle className="h-3.5 w-3.5 mr-1" /> Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          updateMutation.mutate({
                            returnId: ret.id,
                            status: "REJECTED",
                            notes: "Policy exceeded or non-returnable condition",
                          })
                        }
                        disabled={updateMutation.isPending || ret.status === "REJECTED"}
                        className="rounded-lg h-8 px-3 text-rose-600 border-rose-200 hover:bg-rose-50"
                      >
                        <XCircle className="h-3.5 w-3.5 mr-1" /> Reject
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
