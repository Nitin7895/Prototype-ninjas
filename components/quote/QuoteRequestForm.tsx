"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { de } from "@/content/de";
import { getProduct } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { QuoteItemRow } from "./QuoteItemRow";
import { useQuote } from "./QuoteProvider";

type FieldName = "company" | "contact" | "email" | "phone" | "consent";
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d][\d\s()/.+-]{4,}$/;

const inputCls = "h-12 w-full rounded-lg border-2 bg-white px-4 text-lg text-ink focus:border-navy";

export function QuoteRequestForm() {
  const t = de.form;
  const { items, clear } = useQuote();
  const params = useSearchParams();
  const callbackProduct = getProduct(params.get("rueckruf") ?? "");

  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const successRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "done") successRef.current?.focus();
  }, [status]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const val = (k: string) => String(fd.get(k) ?? "").trim();

    const next: Errors = {};
    if (!val("company")) next.company = t.errors.company;
    if (!val("contact")) next.contact = t.errors.contact;
    if (!EMAIL_RE.test(val("email"))) next.email = t.errors.email;
    if (val("phone") && !PHONE_RE.test(val("phone"))) next.phone = t.errors.phone;
    if (fd.get("consent") !== "on") next.consent = t.errors.consent;
    setErrors(next);

    const firstKey = (Object.keys(next) as FieldName[])[0];
    if (firstKey) {
      document.getElementById(`f-${firstKey}`)?.focus();
      return;
    }

    const payload = {
      company: val("company"),
      contact: val("contact"),
      email: val("email"),
      phone: val("phone"),
      desiredDate: val("date"),
      message: val("message"),
      consent: true,
      items: items.map(({ productId, name, colour, quantity, finishing }) => ({
        productId,
        name,
        colour,
        quantity,
        finishing,
      })),
    };

    setStatus("sending");
    // TODO: Connect a real endpoint or email service here (e.g. POST /api/anfrage).
    // Prototype only: nothing is sent, the payload is just logged.
    console.info("[EX-ADD Prototyp] Anfrage (nicht gesendet):", payload);
    window.setTimeout(() => {
      clear();
      setStatus("done");
    }, 600);
  };

  if (status === "done") {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-line bg-white p-8 text-center shadow-card sm:p-12">
        <CheckCircle2 className="mx-auto h-14 w-14 text-navy" aria-hidden />
        <h2 ref={successRef} tabIndex={-1} className="mt-5 text-3xl font-bold leading-tight text-heading outline-none">
          {t.success.title}
        </h2>
        <p className="mt-4 text-lg text-ink">{t.success.text}</p>
        <p className="mt-4 rounded-lg bg-mist px-4 py-3 text-sm text-muted">{t.success.prototypeNote}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">{t.success.back}</Button>
          <Button href="/#produkte" variant="secondary">
            {t.success.more}
          </Button>
        </div>
      </div>
    );
  }

  const errorList = Object.values(errors);
  const err = (k: FieldName) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });
  const border = (k: FieldName) => (errors[k] ? "border-danger" : "border-line");
  const fieldError = (k: FieldName) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-1.5 text-base font-semibold text-danger">
        {errors[k]}
      </p>
    ) : null;
  const label = "mb-2 block text-base font-bold text-navy";

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
      <section aria-labelledby="summary-title" ref={summaryRef} className="lg:order-2">
        <h2 id="summary-title" className="text-2xl font-bold text-heading">
          {t.summaryTitle}
        </h2>
        {items.length === 0 ? (
          <div className="mt-5 rounded-xl border border-line bg-mist p-6">
            <p className="text-lg font-bold text-navy">{t.emptyTitle}</p>
            <p className="mt-2 text-base text-muted">{t.emptyText}</p>
            <Button href="/#produkte" variant="secondary" className="mt-5">
              {de.drawer.browse}
            </Button>
          </div>
        ) : (
          <ul className="mt-5 space-y-3">
            {items.map((item) => (
              <QuoteItemRow key={item.id} item={item} />
            ))}
          </ul>
        )}
      </section>

      <form noValidate onSubmit={onSubmit} className="space-y-6 lg:order-1" aria-label={t.pageTitle}>
        {errorList.length > 0 && (
          <div role="alert" className="rounded-xl border-2 border-danger bg-white p-5">
            <p className="font-bold text-danger">{t.errorSummary}</p>
            <ul className="mt-2 list-disc pl-5 text-base text-danger">
              {errorList.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-sm text-muted">{t.required}</p>

        <div>
          <label htmlFor="f-company" className={label}>
            {t.company} *
          </label>
          <input id="f-company" name="company" autoComplete="organization" required className={`${inputCls} ${border("company")}`} {...err("company")} />
          {fieldError("company")}
        </div>
        <div>
          <label htmlFor="f-contact" className={label}>
            {t.contact} *
          </label>
          <input id="f-contact" name="contact" autoComplete="name" required className={`${inputCls} ${border("contact")}`} {...err("contact")} />
          {fieldError("contact")}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="f-email" className={label}>
              {t.email} *
            </label>
            <input id="f-email" name="email" type="email" autoComplete="email" required className={`${inputCls} ${border("email")}`} {...err("email")} />
            {fieldError("email")}
          </div>
          <div>
            <label htmlFor="f-phone" className={label}>
              {t.phone}
            </label>
            <input id="f-phone" name="phone" type="tel" autoComplete="tel" className={`${inputCls} ${border("phone")}`} {...err("phone")} />
            {fieldError("phone")}
          </div>
        </div>
        <div>
          <label htmlFor="f-date" className={label}>
            {t.date}
          </label>
          <input id="f-date" name="date" type="date" aria-describedby="f-date-hint" className={`${inputCls} border-line sm:max-w-xs`} />
          <p id="f-date-hint" className="mt-1.5 text-sm text-muted">
            {t.dateHint}
          </p>
        </div>
        <div>
          <label htmlFor="f-message" className={label}>
            {t.message}
          </label>
          <textarea
            id="f-message"
            name="message"
            rows={5}
            placeholder={t.messagePlaceholder}
            defaultValue={callbackProduct ? t.callbackPrefill(callbackProduct.name) : ""}
            className="w-full rounded-lg border-2 border-line bg-white px-4 py-3 text-lg text-ink placeholder:text-muted focus:border-navy"
          />
        </div>
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              id="f-consent"
              name="consent"
              type="checkbox"
              className="mt-1 h-6 w-6 shrink-0 accent-navy"
              {...err("consent")}
            />
            <span className="text-base text-ink">
              {t.consent} <Link href="/datenschutz" className="font-semibold text-navy underline">{t.consentLink}</Link> *
            </span>
          </label>
          {fieldError("consent")}
        </div>

        <Button type="submit" className="w-full sm:w-auto sm:min-w-72" disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.submit}
        </Button>
      </form>
    </div>
  );
}
