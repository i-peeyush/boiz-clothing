export const dynamic = "force-dynamic";

import { getAddresses } from "@/lib/actions/addresses";
import { AddressesClient } from "./addresses-client";
import { redirect } from "next/navigation";
import { getCurrentDbUser } from "@/lib/auth";

export const metadata = {
  title: "My Addresses",
  description: "Manage your saved shipping addresses for BOIZ Clothing.",
};

export default async function AddressesPage() {
  const user = await getCurrentDbUser();
  if (!user) redirect("/sign-in?redirect_url=/account/addresses");

  const addresses = await getAddresses();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-black uppercase">My Addresses</h1>
      <p className="mt-2 text-muted-foreground">
        Manage your shipping addresses for faster checkout.
      </p>
      <div className="mt-8">
        <AddressesClient initialAddresses={addresses} />
      </div>
    </div>
  );
}
