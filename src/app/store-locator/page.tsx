import { ContentPage } from "@/components/shared/content-page";

export const metadata = { title: "Store Locator" };

export default function StoreLocatorPage() {
  return (
    <ContentPage title="Store Locator">
      <p>BOIZ is primarily online, but catch us at pop-ups across India.</p>
      <div className="not-prose mt-8 space-y-4">
        {[
          { city: "Mumbai", location: "Bandra Pop-up", date: "Coming Soon" },
          { city: "Delhi", location: "Hauz Khas Pop-up", date: "Coming Soon" },
          { city: "Bangalore", location: "Indiranagar Pop-up", date: "Coming Soon" },
        ].map((store) => (
          <div key={store.city} className="rounded-3xl border p-6">
            <h3 className="font-bold">{store.city}</h3>
            <p className="text-sm text-muted-foreground">{store.location}</p>
            <p className="mt-1 text-xs text-primary">{store.date}</p>
          </div>
        ))}
      </div>
    </ContentPage>
  );
}
