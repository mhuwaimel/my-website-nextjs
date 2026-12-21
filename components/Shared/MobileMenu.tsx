"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useNavItems } from "./Menu";
import ActiveLink from "./active-link";

export default function MobileMenu({ children }: { children: ReactNode }) {
  const { t, dir } = usePreferences();
  const items = useNavItems();
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="paper" size="icon" className="lg:hidden" aria-label={t.aria.menu}>{children}</Button>
      </SheetTrigger>
      <SheetContent dir={dir} side="top" aria-describedby={undefined} className="max-h-dvh overflow-auto">
        <SheetTitle className="mb-4 text-accent">{t.aria.menu}</SheetTitle>
        <nav className="grid gap-2">
          {items.map(item => (
            <ActiveLink key={item.id} href={item.url} onClick={() => setOpen(false)}>{item.label}</ActiveLink>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
