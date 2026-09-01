"use client";

import { useState } from "react";
import { adminApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function OrderActions({
  orderId,
  status,
  paymentStatus,
}: {
  orderId: string;
  status: string;
  paymentStatus: string;
}) {
  const [loading, setLoading] = useState(false);

  const updateStatus = async (newStatus: string) => {
    setLoading(true);
    try {
      await adminApi.updateOrderStatus(orderId, newStatus);
      toast.success("Order updated");
    } catch {
      toast.error("Failed to update order");
    } finally {
      setLoading(false);
    }
  };

  const handleRefund = async () => {
    setLoading(true);
    try {
      await adminApi.refundOrder(orderId);
      toast.success("Refund processed");
    } catch {
      toast.error("Refund failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-1">
      {status === "PENDING" && (
        <Button size="sm" variant="outline" disabled={loading} onClick={() => updateStatus("CONFIRMED")}>
          Confirm
        </Button>
      )}
      {status === "CONFIRMED" && (
        <Button size="sm" variant="outline" disabled={loading} onClick={() => updateStatus("SHIPPED")}>
          Ship
        </Button>
      )}
      {status === "SHIPPED" && (
        <Button size="sm" variant="outline" disabled={loading} onClick={() => updateStatus("DELIVERED")}>
          Deliver
        </Button>
      )}
      {paymentStatus === "PAID" && (
        <Button size="sm" variant="destructive" disabled={loading} onClick={handleRefund}>
          Refund
        </Button>
      )}
    </div>
  );
}
