import { adminApi } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

export default async function AdminCustomersPage() {
  let customers: any[] = [];
  try {
    customers = ((await adminApi.getCustomers()) as any[]) || [];
  } catch (err) {
    console.error("Failed to fetch customers:", err);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Customers</h1>
      <p className="text-muted-foreground">{customers.length} customers</p>
      <div className="mt-8 overflow-x-auto rounded-3xl border">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Tier</th>
              <th className="px-4 py-3 text-left">Points</th>
              <th className="px-4 py-3 text-left">Orders</th>
              <th className="px-4 py-3 text-left">Joined</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-b">
                <td className="px-4 py-3">
                  <p className="font-medium">
                    {customer.firstName} {customer.lastName}
                  </p>
                  <p className="text-xs text-muted-foreground">{customer.email}</p>
                </td>
                <td className="px-4 py-3 capitalize">{customer.loyaltyTier.toLowerCase()}</td>
                <td className="px-4 py-3">{customer.loyaltyPoints}</td>
                <td className="px-4 py-3">{customer._count.orders}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(customer.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
