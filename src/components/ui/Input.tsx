"use client";

import clsx from "clsx";
import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, name, ...props }, ref) => {
    const controlId = id ?? name;

    return (
      <div className="flex flex-col gap-1.5">
        {label ? (
          <label
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
            htmlFor={controlId}
          >
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={controlId}
          name={name}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${controlId}-error` : undefined}
          className={clsx(
            "w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:placeholder:text-slate-500",
            error
              ? "border-red-500 focus-visible:ring-red-400"
              : "border-slate-200 focus-visible:border-indigo-200",
            className,
          )}
          {...props}
        />
        {error ? (
          <p id={`${controlId}-error`} className="text-xs font-medium text-red-500">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";

