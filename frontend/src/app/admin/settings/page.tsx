import { productsApi } from "@/lib/api";
import { SettingsForm } from "@/components/admin/settings-form";

export default async function AdminSettingsPage() {
  let settings = null;
  try {
    const data = (await productsApi.getHomepageData()) as any;
    settings = data?.settings;
  } catch (err) {
    console.error("Failed to fetch settings:", err);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Site Settings</h1>
      <p className="text-muted-foreground">
        Customize your store without code changes
      </p>
      <div className="mt-8">
        <SettingsForm settings={settings} />
      </div>
    </div>
  );
}
