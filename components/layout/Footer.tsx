import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { de } from "@/content/de";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Footer() {
  const c = de.company;
  const f = de.footer;
  return (
    <footer className="mt-auto bg-navy text-white" data-theme="dark">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
        <div className="md:col-span-2 lg:col-span-1">
          <Logo onDark />
          <p className="mt-5 max-w-xs text-base text-white/85">{f.about}</p>
        </div>

        {f.groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="font-sans text-base font-bold uppercase tracking-wider text-amber">{group.title}</h2>
            <ul className="mt-4 space-y-1">
              {group.links.map((l) => (
                <li key={l.label}>
                  {l.href.includes("#") ? (
                    <a href={l.href} className="inline-flex min-h-10 items-center text-base text-white/90 hover:text-white hover:underline">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="inline-flex min-h-10 items-center text-base text-white/90 hover:text-white hover:underline">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <address className="not-italic">
          <h2 className="font-sans text-base font-bold uppercase tracking-wider text-amber">{f.contactTitle}</h2>
          <ul className="mt-4 space-y-3 text-base text-white/90">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber" aria-hidden />
              <span>
                {c.legalName}
                <br />
                {c.street}
                <br />
                {c.city}
              </span>
            </li>
            <li>
              <a href={c.phoneHref} className="flex items-center gap-3 hover:underline">
                <Phone className="h-5 w-5 shrink-0 text-amber" aria-hidden />
                Tel. {c.phone}
              </a>
            </li>
            <li>
              <a href={c.emailHref} className="flex items-center gap-3 hover:underline">
                <Mail className="h-5 w-5 shrink-0 text-amber" aria-hidden />
                {c.email}
              </a>
            </li>
          </ul>
        </address>
      </Container>
      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-2 py-5 text-sm text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-white">{f.note}</p>
          <div className="text-white/75 sm:text-right">
            <p>{f.placeholderLine}</p>
            <p>{f.imageCredit}</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
