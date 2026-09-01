import { adminApi } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  AlertTriangle,
} from "lucide-react";

export default async function AdminDashboardPage() {
  let stats: any = {
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalProducts: 0,
    abandonedCarts: 0,
    recentOrders: [],
    topProducts: [],
  };

  try {
    stats = await adminApi.getStats();
  } catch (error) {
    console.error("Failed to fetch admin stats:", error);
  }

  const cards = [
    {
      title: "Total Revenue",
      value: formatPrice(stats.totalRevenue),
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders.toString(),
      icon: ShoppingCart,
      color: "text-primary",
    },
    {
      title: "Customers",
      value: stats.totalUsers.toString(),
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Active Products",
      value: stats.totalProducts.toString(),
      icon: Package,
      color: "text-purple-600",
    },
    {
      title: "Abandoned Carts",
      value: stats.abandonedCarts.toString(),
      icon: AlertTriangle,
      color: "text-orange-600",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground">Welcome to BOIZ Admin</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{card.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(stats.recentOrders || []).map((order: any) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between border-b pb-3 last:border-0"
                >
                  <div>
                    <p className="font-medium">{order.orderNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.user?.email ?? order.guestEmail ?? "Guest"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatPrice(Number(order.total))}</p>
                    <p className="text-xs capitalize text-muted-foreground">
                      {order.status.toLowerCase()}
                    </p>
                  </div>
                </div>
              ))}
              {(stats.recentOrders || []).length === 0 && (
                <p className="text-sm text-muted-foreground">No orders yet</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(stats.topProducts || []).map((product: any, i: number) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {i + 1}
                    </span>
                    <p className="font-medium">{product.name}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {product.soldCount} sold
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
