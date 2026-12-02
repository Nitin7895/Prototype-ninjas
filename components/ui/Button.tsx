import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "navy" | "secondary" | "secondaryOnDark" | "ghost";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold leading-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-amber text-navy hover:bg-amber-hover",
  navy: "bg-navy text-white hover:bg-navy-900",
  secondary: "border-2 border-navy bg-white text-navy hover:bg-navy-50",
  secondaryOnDark: "border-2 border-white bg-transparent text-white hover:bg-white/10",
  ghost: "text-navy underline-offset-4 hover:bg-navy-50 hover:underline",
};

type Props = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
  href?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export function Button({ variant = "primary", className = "", children, href, ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) {
    // Hash targets use a plain anchor so the hashchange event fires on the same page.
    if (href.includes("#")) {
      return (
        <a href={href} className={cls}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}
