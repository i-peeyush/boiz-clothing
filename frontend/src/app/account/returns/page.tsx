"use client";

import { useState } from "react";
import Link from "next/link";
import { RotateCcw, PackageCheck, AlertCircle, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AccountReturnsPage() {
  const [returnRequests] = useState([
    {
      id: "RET-8942",
      orderNumber: "BOIZ-742918",
      productName: "Tokyo Cyberpunk Heavyweight Hoodie (Size: M)",
      type: "EXCHANGE",
      reason: "Need a larger size for extra oversized fit",
      status: "APPROVED",
      date: "August 24, 2026",
      statusMessage: "Exchange approved! Courier pickup scheduled for tomorrow.",
    },
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Returns & Exchanges
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track status of active returns, replacements, and instant refunds.
          </p>
        </div>
        <Link href="/return-policy">
          <Button variant="outline" size="sm" className="rounded-xl">
            Return Policy
          </Button>
        </Link>
      </div>

      {returnRequests.length > 0 ? (
        <div className="space-y-4">
          {returnRequests.map((ret) => (
            <div key={ret.id} className="rounded-2xl border bg-card p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">Return #{ret.id}</span>
                    <span className="text-xs text-muted-foreground">• Order #{ret.orderNumber}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground">{ret.productName}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                    ret.status === "APPROVED"
                      ? "bg-emerald-50 text-emerald-700"
                      : ret.status === "REJECTED"
                      ? "bg-rose-50 text-rose-700"
                      : "bg-amber-50 text-amber-700"
                  }`}>
                    {ret.status === "APPROVED" ? (
                      <PackageCheck className="h-3.5 w-3.5" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" />
                    )}
                    {ret.status}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                <div>
                  <span className="font-bold uppercase tracking-wider text-muted-foreground">Reason</span>
                  <p className="mt-1 font-medium text-sm text-foreground">{ret.reason}</p>
                </div>
                <div>
                  <span className="font-bold uppercase tracking-wider text-muted-foreground">Status Update</span>
                  <p className="mt-1 font-medium text-sm text-primary">{ret.statusMessage}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border bg-card p-12 text-center">
          <RotateCcw className="mx-auto h-12 w-12 text-muted-foreground/40" />
          <h3 className="mt-4 font-bold">No Active Returns</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Need to return or exchange an item? You can request it directly from your order details page within 7 days of delivery.
          </p>
          <Link href="/account/orders" className="mt-6 inline-block">
            <Button className="rounded-xl font-bold">View My Orders</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
