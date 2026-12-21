"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Chapter } from "./Chapter";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export default function NotFoundContent() {
  const { t, isRTL } = usePreferences();
  return (
    <Chapter number="404" label={t.errors.home}>
      <h1>404 · {t.errors.notFoundTitle}</h1>
      <p className="my-6">{t.errors.notFoundDescription}</p>
      <Button asChild><Link href={isRTL ? "/" : "/en"}>{t.errors.home}</Link></Button>
    </Chapter>
  );
}
