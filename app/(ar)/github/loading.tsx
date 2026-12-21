"use client";

import { usePreferences } from "@/components/providers/PreferencesProvider";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  const { t } = usePreferences();
  return (
    <div role="status" className="py-12">
      <p className="mb-8 text-primary">{t.repos.loading}</p>
      <div className="grid gap-6 md:grid-cols-2">
        {[1,2,3,4].map(i => <Skeleton key={i} className="h-40 rounded-sm bg-muted" />)}
      </div>
    </div>
  );
}
