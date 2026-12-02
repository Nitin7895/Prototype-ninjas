import type { Metadata } from "next";
import { de } from "@/content/de";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: de.legal.imprintTitle,
  description: de.legal.imprintText,
};

/** PLACEHOLDER page: the client supplies the remaining legal details. */
export default function ImpressumPage() {
  const c = de.company;
  return (
    <Container className="py-12 md:py-16">
      <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">{de.legal.imprintTitle}</h1>
      <p className="mt-6 max-w-2xl text-lg text-ink">{de.legal.imprintText}</p>
      <address className="mt-6 text-lg not-italic text-ink">
        <strong>{c.legalName}</strong>
        <br />
        {c.street}
        <br />
        {c.city}
        <br />
        Tel. {c.phone}
        <br />
        {c.email}
      </address>
      <p className="mt-6 max-w-2xl rounded-xl border border-line bg-mist px-5 py-4 text-base text-muted">
        {de.legal.placeholderNote}
      </p>
      <div className="mt-8">
        <Button href="/" variant="secondary">
          {de.legal.back}
        </Button>
      </div>
    </Container>
  );
}
