import { LegalPage } from "../legal";
import { site } from "@/lib/content";

export const metadata = { title: "Terms of use – DevLabour" };

// TODO: replace with DevLabour's real terms
export default function Terms() {
  return (
    <LegalPage title="Terms of use">
      <p>Placeholder – please replace with the company&apos;s real terms.</p>
      <h2>Business details</h2>
      <p>
        {site.name}
        <br />
        ABN {site.abn}
        <br />
        {site.address}
      </p>
      <h2>Contact</h2>
      <p>
        Phone: {site.phone}
        <br />
        Email: {site.email}
      </p>
      <h2>Use of this website</h2>
      <p>Information on this website is general in nature. Rates, availability and services are confirmed in writing for each placement.</p>
    </LegalPage>
  );
}
