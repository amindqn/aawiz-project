import clsx from "clsx";
import type { PropsWithChildren } from "react";

type CardProps = PropsWithChildren<{
  className?: string;
}>;

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-lg shadow-slate-900/5 transition hover:-translate-y-0.5 hover:shadow-xl dark:shadow-black/30",
        className,
      )}
    >
      {children}
    </div>
  );
}
