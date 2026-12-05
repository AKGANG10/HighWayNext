import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/format";

export type ButtonVariant = "primary" | "outline" | "light" | "ghost" | "whatsapp";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy-800 text-white shadow-sm hover:bg-navy-700",
  outline: "bg-white text-navy-900 ring-1 ring-inset ring-ink-900/15 hover:bg-navy-50 hover:ring-navy-800/30",
  light: "bg-white text-navy-900 shadow-sm hover:bg-navy-50",
  ghost: "text-white ring-1 ring-inset ring-white/40 hover:bg-white/10",
  whatsapp: "bg-[#1C9E52] text-white shadow-sm hover:bg-[#178A47]",
};

export const buttonClass = (variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) =>
  cn(base, sizes[size], variants[variant], className);

type LinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  ariaLabel?: string;
};

/** Internal links use next/link; http(s)/tel links open as plain anchors. */
export function ButtonLink({ href, children, variant, size, className, ariaLabel }: LinkProps) {
  const cls = buttonClass(variant, size, className);
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant, size, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, size, className)} {...rest} />;
}
