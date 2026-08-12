import { ContentPage } from "@/components/shared/content-page";

export const metadata = { title: "FAQs" };

const faqs = [
  {
    q: "What sizes do you offer?",
    a: "We offer XS through XXL. Most of our tees and hoodies are oversized fit. Check the size guide on each product page.",
  },
  {
    q: "How long does shipping take?",
    a: "Standard delivery takes 3-7 business days. Express shipping is available at checkout.",
  },
  {
    q: "What is your return policy?",
    a: "We offer 7-day returns on unworn items with tags attached. Visit our Refund Policy for details.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently we ship across India. International shipping coming soon.",
  },
  {
    q: "How do I track my order?",
    a: "Use the Track Order page with your order number, or check your account dashboard.",
  },
];

export default function FAQsPage() {
  return (
    <ContentPage title="FAQs">
      <div className="space-y-6 not-prose">
        {faqs.map((faq) => (
          <div key={faq.q} className="rounded-3xl border p-6">
            <h3 className="font-bold">{faq.q}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{faq.a}</p>
          </div>
        ))}
      </div>
    </ContentPage>
  );
}
