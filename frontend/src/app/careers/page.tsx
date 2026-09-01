import { ContentPage } from "@/components/shared/content-page";

export const metadata = { title: "Careers" };

export default function CareersPage() {
  return (
    <ContentPage title="Careers at BOIZ">
      <p>Join the tribe! We&apos;re always looking for passionate people who live and breathe street culture.</p>
      <h2>Open Positions</h2>
      <ul>
        <li>Social Media Manager</li>
        <li>Graphic Designer</li>
        <li>E-commerce Operations</li>
        <li>Content Creator</li>
      </ul>
      <p>Send your portfolio to careers@boizclothing.com</p>
    </ContentPage>
  );
}
