import Link from "next/link";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="legal-page">
      <Link href="/" className="legal-back">← Back to home</Link>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
