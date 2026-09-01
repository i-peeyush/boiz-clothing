import { adminApi } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { OrderActions } from "@/components/admin/order-actions";

export default async function AdminOrdersPage() {
  let orders: any[] = [];
  try {
    orders = ((await adminApi.getOrders()) as any[]) || [];
  } catch (err) {
    console.error("Failed to fetch orders:", err);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
          <p className="text-muted-foreground">{orders.length} orders</p>
        </div>
        <a href={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/admin/orders/export`} target="_blank" rel="noreferrer">
          <Button variant="outline">Export CSV</Button>
        </a>
      </div>

      <div className="mt-8 overflow-x-auto rounded-3xl border">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left">Order</th>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Total</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Payment</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">{order.orderNumber}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {order.user?.email ?? order.guestEmail ?? "Guest"}
                </td>
                <td className="px-4 py-3">{formatPrice(Number(order.total))}</td>
                <td className="px-4 py-3 capitalize">{order.status.toLowerCase()}</td>
                <td className="px-4 py-3 capitalize">{order.paymentStatus.toLowerCase()}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <OrderActions orderId={order.id} status={order.status} paymentStatus={order.paymentStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
