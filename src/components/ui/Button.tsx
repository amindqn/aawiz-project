"use client";

import clsx from "clsx";
import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-indigo-600 text-white shadow-md shadow-indigo-600/30 hover:bg-indigo-500 focus-visible:ring-indigo-500 disabled:bg-indigo-400 dark:bg-indigo-500 dark:text-white dark:shadow-indigo-500/30 dark:hover:bg-indigo-400 dark:disabled:bg-indigo-400/80",
  outline:
    "border border-border text-foreground hover:border-indigo-300 hover:text-indigo-700 dark:hover:border-indigo-400 dark:hover:text-indigo-200 dark:bg-transparent",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed";

const spinner = (
  <span
    aria-hidden
    className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
  />
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", loading = false, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      className={clsx(baseStyles, variantStyles[variant], className)}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && spinner}
      <span className="whitespace-nowrap">{children}</span>
    </button>
  ),
);

Button.displayName = "Button";
