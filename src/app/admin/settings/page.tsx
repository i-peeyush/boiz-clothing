import { getSiteSettings } from "@/lib/actions/products";
import { SettingsForm } from "@/components/admin/settings-form";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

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
