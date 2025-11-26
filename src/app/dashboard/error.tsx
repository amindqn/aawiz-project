"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DashboardError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="space-y-4 rounded-2xl border border-red-200/60 bg-red-50 p-6 text-sm text-red-800 shadow-sm dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-100">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.15em]">Error</p>
        <p>We could not load the dashboard data. Please try again.</p>
      </div>
      <Button onClick={reset} variant="outline">
        Retry
      </Button>
    </div>
  );
}

