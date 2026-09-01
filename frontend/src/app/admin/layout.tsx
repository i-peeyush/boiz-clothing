export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Boxes,
  RotateCcw,
  Star,
  Users,
  Tag,
  Image,
  Sparkles,
  Sliders,
  Settings,
  BarChart3,
  FolderOpen,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminNav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/returns", label: "Returns", icon: RotateCcw },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/coupons", label: "Coupons", icon: Tag },
  { href: "/admin/categories", label: "Categories", icon: FolderOpen },
  { href: "/admin/collections", label: "Collections", icon: Layers },
  { href: "/admin/homepage", label: "Homepage CMS", icon: Sliders },
  { href: "/admin/marketing", label: "Marketing", icon: Sparkles },
  { href: "/admin/banners", label: "Banners", icon: Image },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await isAdmin();
  if (!admin) redirect("/sign-in?redirect_url=/admin");

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 shrink-0 border-r bg-card lg:block">
        <div className="border-b p-6">
          <Link href="/admin" className="font-display text-xl font-black text-primary">
            BOIZ Admin
          </Link>
        </div>
        <nav className="space-y-1 p-4" aria-label="Admin navigation">
          {adminNav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="border-t p-4">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-primary"
          >
            ← Back to Store
          </Link>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="border-b bg-card p-4 lg:hidden">
          <Link href="/admin" className="font-display text-lg font-black text-primary">
            BOIZ Admin
          </Link>
          <div className="mt-2 flex gap-2 overflow-x-auto">
            {adminNav.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
