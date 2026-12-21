"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export default function ScrollToTop() {
  const { t } = usePreferences();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  if (!visible) return null;
  return <Button size="icon" className="fixed bottom-5 end-4 z-30 shadow-paper"
    onClick={() => { window.scrollTo({ top: 0 }); document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true }); }}
    aria-label={t.aria.backToTop}><ArrowUp /></Button>;
}
