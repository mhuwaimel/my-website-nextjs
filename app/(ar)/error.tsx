"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export default function Error({ reset }: { reset: () => void }) {
  const { t, isRTL } = usePreferences();
  return (
    <div role="alert" className="py-16">
      <h1 className="mb-6 text-destructive">{t.errors.title}</h1>
      <div className="flex flex-wrap gap-4">
        <Button onClick={reset}>{t.errors.retry}</Button>
        <Button asChild variant="paper"><Link href={isRTL ? "/" : "/en"}>{t.errors.home}</Link></Button>
      </div>
    </div>
  );
}
