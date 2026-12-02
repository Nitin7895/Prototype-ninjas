import { Clock, Mail, Phone } from "lucide-react";
import { de } from "@/content/de";
import { Container } from "@/components/ui/Container";

export function TopBar() {
  const c = de.company;
  return (
    <div className="bg-navy-900 text-white" data-theme="dark">
      <Container className="flex min-h-10 items-center justify-between gap-4 py-1.5 text-sm">
        <div className="flex items-center gap-5">
          <a href={c.phoneHref} className="inline-flex items-center gap-2 font-semibold hover:underline">
            <Phone className="h-4 w-4" aria-hidden />
            {c.phone}
          </a>
          <a href={c.emailHref} className="hidden items-center gap-2 hover:underline sm:inline-flex">
            <Mail className="h-4 w-4" aria-hidden />
            {c.email}
          </a>
        </div>
        <p className="hidden items-center gap-2 text-white/90 md:inline-flex">
          <Clock className="h-4 w-4" aria-hidden />
          {de.topBar.hours}
        </p>
      </Container>
    </div>
  );
}
