import { LegalPage } from "../legal";
import { site } from "@/lib/content";

export const metadata = { title: "Privacy policy – DevLabour" };

// TODO: replace with DevLabour's full privacy policy (Australian Privacy Principles)
export default function Privacy() {
  return (
    <LegalPage title="Privacy policy">
      <p>Placeholder – please replace with the company&apos;s complete privacy policy.</p>
      <h2>What we collect</h2>
      <p>
        When you contact us we collect the details you choose to send, such as your name, contact details, trade,
        licences and work history. We use them only to respond to your enquiry and to match workers with jobs.
      </p>
      <h2>Contact form</h2>
      <p>The form opens your email client. No data is stored through this website.</p>
      <h2>Hosting</h2>
      <p>This website is hosted by Vercel Inc. When you visit it, technically necessary data (e.g. IP address, time) is processed.</p>
      <h2>Contact</h2>
      <p>
        Questions about your privacy: {site.email} or {site.phone}.
      </p>
    </LegalPage>
  );
}
