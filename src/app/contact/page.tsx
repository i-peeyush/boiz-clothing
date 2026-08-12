import { ContentPage } from "@/components/shared/content-page";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Contact",
  description: "Get in touch with BOIZ Clothing customer support.",
};

export default function ContactPage() {
  return (
    <ContentPage title="Contact Us">
      <p>
        Have a question? We&apos;d love to hear from you. Reach out and our tribe
        support team will get back within 24 hours.
      </p>
      <form className="mt-8 max-w-md space-y-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div>
          <Label htmlFor="message">Message</Label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className="flex w-full rounded-2xl border border-input bg-background px-4 py-2 text-sm"
          />
        </div>
        <Button type="submit">Send Message</Button>
      </form>
      <div className="mt-8 text-sm text-muted-foreground">
        <p>Email: support@boizclothing.com</p>
        <p>Hours: Mon-Sat, 10AM - 7PM IST</p>
      </div>
    </ContentPage>
  );
}
