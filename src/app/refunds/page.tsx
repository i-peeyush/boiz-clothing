import { ContentPage } from "@/components/shared/content-page";

export const metadata = { title: "Refund Policy" };

export default function RefundsPage() {
  return (
    <ContentPage title="Refund Policy">
      <p>We accept returns within 7 days of delivery for unworn items with original tags.</p>
      <h2>Return Process</h2>
      <p>Initiate a return from your account dashboard or contact support. Once approved, refunds are processed within 5-7 business days.</p>
      <h2>Exchanges</h2>
      <p>Size exchanges available within 7 days. Contact support to arrange an exchange.</p>
    </ContentPage>
  );
}
