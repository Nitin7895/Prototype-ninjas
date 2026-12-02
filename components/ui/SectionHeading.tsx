import type { ReactNode } from "react";

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  align = "left",
  onDark = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-3 text-sm font-bold uppercase tracking-wider ${onDark ? "text-amber" : "text-navy/80"}`}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={`text-3xl font-bold leading-tight sm:text-4xl ${onDark ? "text-white" : "text-heading"}`}>
        {title}
      </h2>
      {children && <p className={`mt-4 text-lg ${onDark ? "text-white/85" : "text-muted"}`}>{children}</p>}
    </div>
  );
}
