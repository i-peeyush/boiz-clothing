import { ContentPage } from "@/components/shared/content-page";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <ContentPage title="Privacy Policy">
      <p>BOIZ Clothing respects your privacy. We collect only necessary information to process orders and improve your experience.</p>
      <h2>Data We Collect</h2>
      <p>Name, email, shipping address, phone number, and payment information (processed securely via Stripe/Razorpay).</p>
      <h2>How We Use Data</h2>
      <p>Order fulfillment, customer support, marketing (with consent), and service improvement.</p>
    </ContentPage>
  );
}
