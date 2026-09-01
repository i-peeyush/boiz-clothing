import { ContentPage } from "@/components/shared/content-page";

export const metadata = { title: "Shipping Policy" };

export default function ShippingPage() {
  return (
    <ContentPage title="Shipping Policy">
      <p>Free shipping on orders above ₹999. Standard shipping ₹99 for orders below.</p>
      <h2>Delivery Timeline</h2>
      <p>Metro cities: 3-5 business days. Other locations: 5-7 business days.</p>
      <h2>Order Processing</h2>
      <p>Orders are processed within 1-2 business days after payment confirmation.</p>
    </ContentPage>
  );
}
