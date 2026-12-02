import type { Metadata } from "next";
import { de } from "@/content/de";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: de.legal.privacyTitle,
  description: de.legal.privacyText,
};

/** PLACEHOLDER page: the client supplies the final privacy policy. */
export default function DatenschutzPage() {
  return (
    <Container className="py-12 md:py-16">
      <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">{de.legal.privacyTitle}</h1>
      <p className="mt-6 max-w-2xl text-lg text-ink">{de.legal.privacyText}</p>
      <p className="mt-4 max-w-2xl rounded-xl border border-line bg-mist px-5 py-4 text-base text-muted">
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
