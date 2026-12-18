"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export default function NotFoundContent() {
  const { t, dir } = usePreferences();
  return (
    <div className="flex min-h-screen min-w-full items-center justify-center">
      <div className="space-y-6 rounded-lg bg-linear-to-br from-white to-purple-100 p-6 text-center shadow-xl">
        <h1 className="text-6xl font-bold text-[#6936f5]">404</h1>
        <h2 className="font-[tajawal] text-3xl font-semibold text-gray-800">
          {t.errors.notFoundTitle}
        </h2>
        <p className="mx-auto max-w-md font-[tajawal] text-gray-600">
          {t.errors.notFoundDescription}
        </p>
        <Link
          href={dir === "rtl" ? "/" : "/en"}
          className="inline-flex items-center rounded-md bg-[#6936f5] px-4 py-2 text-white transition-colors duration-200 hover:bg-[#5a2dd3] font-[tajawal]"
        >
          <Home className="ms-4 h-5 w-5" />
          {t.errors.back}
        </Link>
      </div>
    </div>
  );
}
