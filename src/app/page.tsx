import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { FormContainer } from "@/features/form/FormContainer";

export default function HomePage() {
  return (
    <section className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
      <div className="space-y-6">
        <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground">
          Form Validation
          <span className="h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_0_6px_rgba(99,102,241,0.2)]" />
        </p>
        <div className="space-y-4">
          <h1 className="font-display text-4xl leading-tight text-foreground sm:text-5xl">
            Collect reliable data with guardrails built in.
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            React Hook Form + Zod keep inputs honest, while reusable UI primitives make
            iteration quick. Toggle the theme, submit the form, and hop into the dashboard.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:-translate-y-0.5 hover:bg-indigo-500 dark:bg-indigo-500 dark:shadow-indigo-500/30 dark:hover:bg-indigo-400"
          >
            View dashboard
          </Link>
          <Link
            href="#form"
            className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:border-indigo-200 hover:bg-muted"
          >
            Try the form
          </Link>
        </div>
        <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          <li className="flex items-center gap-2 rounded-xl border border-border bg-card/80 px-3 py-2 shadow-sm shadow-slate-900/5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Type-safe inputs with Zod
          </li>
          <li className="flex items-center gap-2 rounded-xl border border-border bg-card/80 px-3 py-2 shadow-sm shadow-slate-900/5">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            Reusable UI primitives
          </li>
          <li className="flex items-center gap-2 rounded-xl border border-border bg-card/80 px-3 py-2 shadow-sm shadow-slate-900/5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Mobile-first layout
          </li>
          <li className="flex items-center gap-2 rounded-xl border border-border bg-card/80 px-3 py-2 shadow-sm shadow-slate-900/5">
            <span className="h-2 w-2 rounded-full bg-fuchsia-500" />
            Light & dark modes
          </li>
        </ul>
      </div>

      <Card key="form" className="backdrop-blur">
        <div className="flex flex-col gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Demo form
            </p>
            <h2 className="font-display text-2xl text-foreground">Quick introduction</h2>
            <p className="text-sm text-muted-foreground">
              Required fields, email validation, and an age check handled by Zod.
            </p>
          </div>
          <FormContainer />
        </div>
      </Card>
    </section>
  );
}
