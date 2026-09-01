import { ContentPage } from "@/components/shared/content-page";

export const metadata = { title: "Terms of Service | BOIZ Clothing" };

export default function TermsPage() {
  return (
    <ContentPage title="Terms of Service">
      <p>Last updated: January 2025</p>

      <h2>1. Overview</h2>
      <p>
        By accessing or using the BOIZ Clothing website, you agree to be bound by these Terms of Service. Please read them carefully before placing an order.
      </p>

      <h2>2. Products & Drops</h2>
      <p>
        All products, including limited-edition drops and pre-orders, are subject to availability. We reserve the right to limit the order quantity on any item or refuse service to any customer.
      </p>

      <h2>3. Pricing & Payments</h2>
      <p>
        Prices are listed in INR (₹) inclusive of applicable GST taxes. We reserve the right to modify prices or promotional discounts at any time without prior notice.
      </p>

      <h2>4. Intellectual Property</h2>
      <p>
        All content on this website, including graphic prints, typography, logos, and images, is the exclusive intellectual property of BOIZ Clothing and protected by trademark laws.
      </p>

      <h2>5. Governing Law</h2>
      <p>
        These Terms shall be governed by and construed in accordance with the laws of India, subject to the exclusive jurisdiction of the courts in Gurugram, Haryana.
      </p>
    </ContentPage>
  );
}
