import { ContentPage } from "@/components/shared/content-page";

export const metadata = { title: "Privacy Policy | BOIZ Clothing" };

export default function PrivacyPage() {
  return (
    <ContentPage title="Privacy Policy">
      <p>Last updated: January 2025</p>

      <h2>1. Introduction</h2>
      <p>
        BOIZ Clothing (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed to protecting the personal data of our tribe members. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
      </p>

      <h2>2. Information We Collect</h2>
      <p>
        We collect personal information that you voluntarily provide to us when registering on the site, placing an order, subscribing to our newsletter, or contacting customer support.
      </p>
      <ul>
        <li>Name, Email Address, Shipping Address, Phone Number</li>
        <li>Account credentials managed securely via Clerk Authentication</li>
        <li>Transaction details and purchase history</li>
        <li>Browser type, IP address, and cookie preferences</li>
      </ul>

      <h2>3. Payment Security</h2>
      <p>
        Payment information is processed directly by PCI-DSS compliant payment gateways (Stripe and Razorpay). BOIZ Clothing does not store or log full credit/debit card numbers or UPI PINs on our servers.
      </p>

      <h2>4. How We Use Your Information</h2>
      <p>
        We use collected data to process your orders, send order tracking updates, deliver newsletter notifications for new drops, prevent fraud, and optimize our streetwear shopping experience.
      </p>

      <h2>5. Contact Us</h2>
      <p>If you have any questions regarding your personal data, contact us at privacy@boizclothing.com.</p>
    </ContentPage>
  );
}
