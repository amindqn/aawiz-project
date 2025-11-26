import { Card } from "@/components/ui/Card";

export default function Loading() {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <div className="h-3 w-32 rounded-full bg-slate-200/80 dark:bg-slate-800" />
        <div className="h-8 w-40 rounded-full bg-slate-200/80 dark:bg-slate-800" />
        <div className="h-4 w-72 rounded-full bg-slate-200/80 dark:bg-slate-800" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Card key={index} className="animate-pulse">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 rounded-xl bg-slate-200/80 dark:bg-slate-800" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-2/3 rounded bg-slate-200/80 dark:bg-slate-800" />
                <div className="h-3 w-full rounded bg-slate-200/80 dark:bg-slate-800" />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="h-6 w-16 rounded-full bg-slate-200/80 dark:bg-slate-800" />
              <div className="h-6 w-20 rounded-full bg-slate-200/80 dark:bg-slate-800" />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

