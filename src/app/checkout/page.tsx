"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCartStore } from "@/store/cart-store";
import { createOrder, validateCoupon } from "@/lib/actions/orders";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import Script from "next/script";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function CheckoutPage() {
  const { items, getSubtotal, clearCart } = useCartStore();
  const { user, isSignedIn } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [paymentProvider, setPaymentProvider] = useState<"STRIPE" | "RAZORPAY">("RAZORPAY");

  const subtotal = getSubtotal();
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal - discount + shipping;

  const handleApplyCoupon = async () => {
    const result = await validateCoupon(couponCode, subtotal);
    if (result.valid && result.discount) {
      setDiscount(result.discount);
      toast.success("Coupon applied!");
    } else {
      toast.error(result.message ?? "Invalid coupon");
    }
  };

  const handleCheckout = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setLoading(true);
    const formData = new FormData(e.currentTarget);

    try {
      const result = await createOrder(
        items.map((item) => ({
          productId: item.productId,
          name: item.name,
          sku: item.productId,
          price: item.price,
          quantity: item.quantity,
          size: item.size,
          color: item.color,
          image: item.image,
        })),
        {
          email: (formData.get("email") as string) || user?.primaryEmailAddress?.emailAddress || "",
          fullName: formData.get("fullName") as string,
          phone: formData.get("phone") as string,
          line1: formData.get("line1") as string,
          line2: formData.get("line2") as string,
          city: formData.get("city") as string,
          state: formData.get("state") as string,
          postalCode: formData.get("postalCode") as string,
          country: "IN",
          couponCode: couponCode || undefined,
          paymentProvider,
          saveAddress: formData.get("saveAddress") === "on",
        }
      );

      if (result.checkoutUrl) {
        clearCart();
        window.location.href = result.checkoutUrl;
        return;
      }

      if (result.razorpay) {
        const options = {
          key: result.razorpay.key,
          amount: result.razorpay.amount,
          currency: result.razorpay.currency,
          name: "BOIZ Clothing",
          description: `Order ${result.order.orderNumber}`,
          order_id: result.razorpay.orderId,
          handler: () => {
            clearCart();
            router.push(`/checkout/success?order=${result.order.orderNumber}`);
          },
          prefill: {
            email: formData.get("email"),
            contact: formData.get("phone"),
            name: formData.get("fullName"),
          },
          theme: { color: "#2563EB" },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link href="/shop">
          <Button className="mt-4">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-black uppercase">Checkout</h1>

        <form onSubmit={handleCheckout} className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    defaultValue={user?.primaryEmailAddress?.emailAddress ?? ""}
                  />
                </div>
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" name="fullName" required defaultValue={user?.fullName ?? ""} />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" required />
                </div>
                <div>
                  <Label htmlFor="line1">Address</Label>
                  <Input id="line1" name="line1" required />
                </div>
                <div>
                  <Label htmlFor="line2">Apartment, suite, etc.</Label>
                  <Input id="line2" name="line2" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" name="city" required />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input id="state" name="state" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input id="postalCode" name="postalCode" required />
                </div>
                {isSignedIn && (
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="saveAddress" />
                    Save address for future orders
                  </label>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border p-4">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentProvider === "RAZORPAY"}
                    onChange={() => setPaymentProvider("RAZORPAY")}
                  />
                  <div>
                    <p className="font-medium">Razorpay</p>
                    <p className="text-xs text-muted-foreground">UPI, Cards, Net Banking</p>
                  </div>
                </label>
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border p-4">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentProvider === "STRIPE"}
                    onChange={() => setPaymentProvider("STRIPE")}
                  />
                  <div>
                    <p className="font-medium">Stripe</p>
                    <p className="text-xs text-muted-foreground">International cards</p>
                  </div>
                </label>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>
                      {item.name} x{item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}

                <div className="flex gap-2">
                  <Input
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  />
                  <Button type="button" variant="outline" onClick={handleApplyCoupon}>
                    Apply
                  </Button>
                </div>

                <div className="space-y-2 border-t pt-4 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">{formatPrice(total)}</span>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={loading}>
                  {loading ? "Processing..." : `Pay ${formatPrice(total)}`}
                </Button>

                {!isSignedIn && (
                  <p className="text-center text-xs text-muted-foreground">
                    Guest checkout available.{" "}
                    <Link href="/sign-in" className="text-primary hover:underline">
                      Sign in
                    </Link>{" "}
                    for faster checkout.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </form>
      </div>
    </>
  );
}
