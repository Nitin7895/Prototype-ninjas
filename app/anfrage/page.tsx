import type { Metadata } from "next";
import { Suspense } from "react";
import { de } from "@/content/de";
import { Container } from "@/components/ui/Container";
import { QuoteRequestForm } from "@/components/quote/QuoteRequestForm";

export const metadata: Metadata = {
  title: de.form.pageTitle,
  description: de.form.pageText,
};

export default function AnfragePage() {
  return (
    <Container className="py-12 md:py-16">
      <h1 className="text-4xl font-extrabold leading-tight text-heading sm:text-5xl">{de.form.pageTitle}</h1>
      <p className="mb-10 mt-4 max-w-2xl text-lg text-muted">{de.form.pageText}</p>
      <Suspense fallback={null}>
        <QuoteRequestForm />
      </Suspense>
    </Container>
  );
}
