import { ContentPage } from "@/components/shared/content-page";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <ContentPage title="Terms & Conditions">
      <p>By using BOIZ Clothing website, you agree to these terms.</p>
      <h2>Products</h2>
      <p>All products are subject to availability. We reserve the right to limit quantities.</p>
      <h2>Pricing</h2>
      <p>Prices are in INR and include applicable taxes unless stated otherwise.</p>
      <h2>Intellectual Property</h2>
      <p>All BOIZ branding, designs, and content are protected by copyright.</p>
    </ContentPage>
  );
}
