"use client";

import { useState } from "react";
import { refundOrder } from "@/lib/actions/admin";
import { updateOrderStatus } from "@/lib/actions/orders";
import { OrderStatus, PaymentStatus } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function OrderActions({
  orderId,
  status,
  paymentStatus,
}: {
  orderId: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
}) {
  const [loading, setLoading] = useState(false);

  const updateStatus = async (newStatus: OrderStatus) => {
    setLoading(true);
    try {
      await updateOrderStatus(orderId, newStatus);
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
      await refundOrder(orderId);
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
