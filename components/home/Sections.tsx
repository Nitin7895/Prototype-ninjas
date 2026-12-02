import { BookOpen, Handshake, MessageCircle, Phone, Scale, ShieldCheck } from "lucide-react";
import { de } from "@/content/de";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowItWorks() {
  const t = de.steps;
  return (
    <section aria-labelledby="steps-title" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading id="steps-title" title={t.heading}>
            {t.intro}
          </SectionHeading>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {t.items.map((step, i) => (
              <li key={step.title} className="relative rounded-xl border border-line bg-mist p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-xl font-bold text-white" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold text-heading">
                  <span className="sr-only">{t.stepLabel} {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-base text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}

const whyIcons = [Scale, MessageCircle, ShieldCheck, Handshake];

export function WhyUs() {
  const t = de.why;
  return (
    <section id="unternehmen" aria-labelledby="why-title" className="scroll-mt-24 bg-mist py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading id="why-title" title={t.heading}>
            {t.intro}
          </SectionHeading>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.items.map((item, i) => {
              const Icon = whyIcons[i];
              return (
                <li key={item.title}>
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-50 text-navy">
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-heading">{item.title}</h3>
                  <p className="mt-2 text-base text-muted">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

export function CatalogueBand() {
  const t = de.catalogue;
  return (
    <section id="kataloge" aria-labelledby="catalogue-title" className="scroll-mt-24 bg-navy py-14 md:py-16" data-theme="dark">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex items-start gap-5">
          <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber sm:flex">
            <BookOpen className="h-7 w-7" aria-hidden />
          </span>
          <div>
            <h2 id="catalogue-title" className="text-3xl font-bold text-white">
              {t.heading}
            </h2>
            <p className="mt-3 max-w-xl text-lg text-white/90">{t.text}</p>
          </div>
        </div>
        <div>
          {/* PLACEHOLDER: disabled until the catalogue files are provided */}
          <Button disabled aria-disabled>
            {t.button}
          </Button>
          <p className="mt-2 text-sm text-white/80">{t.note}</p>
        </div>
      </Container>
    </section>
  );
}

export function FinalCta() {
  const t = de.cta;
  const c = de.company;
  return (
    <section id="kontakt" aria-labelledby="cta-title" className="scroll-mt-24 py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="rounded-xl bg-mist px-6 py-12 text-center shadow-card sm:px-12 md:py-16">
            <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-bold leading-tight text-heading sm:text-4xl">
              {t.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted">{t.text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={c.phoneHref}
                className="inline-flex min-h-12 items-center gap-3 rounded-lg px-4 text-2xl font-bold text-navy hover:underline"
              >
                <Phone className="h-6 w-6" aria-hidden />
                <span className="sr-only">{t.phoneLabel}: </span>
                {c.phone}
              </a>
              <Button href="/anfrage">{t.button}</Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function TrustRow() {
  return (
    <section aria-label={de.trustLine.label} className="border-b border-line bg-white">
      <Container className="pb-8 pt-4 text-center">
        <p className="text-lg font-semibold text-heading">{de.trustLine.text}</p>
      </Container>
    </section>
  );
}
