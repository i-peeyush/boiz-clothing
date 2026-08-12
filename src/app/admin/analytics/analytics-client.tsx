"use client";

import { useMemo } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";

interface AnalyticsClientProps {
  stats: {
    totalRevenue: number;
    totalOrders: number;
    totalUsers: number;
    totalProducts: number;
    recentOrders: any[];
    abandonedCarts: number;
    topProducts: any[];
    ordersByDay: {
      createdAt: Date;
      _count: number;
      _sum: { total: any }; // Decimal
    }[];
  };
}

export function AnalyticsClient({ stats }: AnalyticsClientProps) {
  // Aggregate ordersByDay by date string (YYYY-MM-DD)
  const chartData = useMemo(() => {
    const dailyMap: Record<string, { date: string; revenue: number; orders: number }> = {};

    // Initialize past 30 days
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      const key = d.toISOString().split("T")[0]; // YYYY-MM-DD
      dailyMap[key] = { date: dateStr, revenue: 0, orders: 0 };
    }

    // Populate with real data
    stats.ordersByDay.forEach((group) => {
      const key = new Date(group.createdAt).toISOString().split("T")[0];
      if (dailyMap[key]) {
        dailyMap[key].orders += group._count;
        dailyMap[key].revenue += Number(group._sum.total ?? 0);
      }
    });

    return Object.values(dailyMap);
  }, [stats.ordersByDay]);

  const COLORS = ["#2563EB", "#F9A8D4", "#10B981", "#F59E0B", "#8B5CF6"];

  const pieData = stats.topProducts.map((p, index) => ({
    name: p.name.split(" ").slice(0, 2).join(" "),
    value: p.soldCount,
    color: COLORS[index % COLORS.length],
  }));

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">
              {formatPrice(stats.totalRevenue)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Paid order totals</p>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Order Conversions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.totalOrders}</p>
            <p className="text-xs text-muted-foreground mt-1">Total placed checkouts</p>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Abandoned Carts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">
              {stats.abandonedCarts}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Recoverable shopping carts</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle>Revenue Trend (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis tickFormatter={(val) => `₹${val}`} />
                  <Tooltip formatter={(value) => [`₹${value}`, "Revenue"]} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#2563EB"
                    strokeWidth={3}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle>Daily Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="orders" fill="#F9A8D4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="rounded-3xl border lg:col-span-2">
          <CardHeader>
            <CardTitle>Product Sales Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.topProducts.map((product, idx) => (
                <div key={product.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {idx + 1}
                    </span>
                    <p className="font-semibold">{product.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{product.soldCount} Sold</p>
                    <p className="text-xs text-muted-foreground">Stock: {product.stock} left</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border">
          <CardHeader>
            <CardTitle>Top Selling Mix</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center items-center">
            {pieData.length > 0 ? (
              <div className="h-[240px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xs text-muted-foreground">Best Sellers</span>
                  <span className="text-lg font-bold">Mix %</span>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm py-16">No sales data available</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
