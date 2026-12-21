"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu as MenuIcon, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import Menu from "./Menu";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const { dir, theme, t, toggleDir, toggleTheme } = usePreferences();
  const rtl = dir === "rtl";
  const localPath = usePathname().replace(/^\/en(?=\/|$)/, "") || "/";
  const other = rtl ? (localPath === "/" ? "/en" : "/en" + localPath) : localPath;
  return (
    <nav className="page-width flex items-center justify-between gap-2 border-b border-primary py-2 lg:py-4">
      <Link href={rtl ? "/" : "/en"} className="flex min-h-11 items-center gap-2 text-primary">
        <span aria-hidden className="wordmark size-8 shrink-0 bg-accent sm:size-11" />
        <span lang="ar" className="font-display text-lg font-bold sm:text-2xl">{t.hero.nickname}</span>
      </Link>
      <Menu />
      <div className="flex items-center text-primary">
        <Button size="icon" variant="paper" asChild>
          <a href={other} hrefLang={rtl ? "en" : "ar"}
            aria-label={rtl ? t.aria.switchToEnglish : t.aria.switchToArabic}
            onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
              event.preventDefault();
              toggleDir();
            }}>
            {rtl ? "EN" : "عربي"}
          </a>
        </Button>
        <span aria-hidden className="h-5 border-s border-border" />
        <Button size="icon" variant="paper" onClick={toggleTheme}
          aria-label={theme === "dark" ? t.aria.switchToLight : t.aria.switchToDark}>
          {theme === "dark" ? <Sun /> : <Moon />}
        </Button>
        <MobileMenu><MenuIcon /></MobileMenu>
      </div>
    </nav>
  );
}
