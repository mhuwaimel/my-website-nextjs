import "./globals.css";
import { noFlashScript } from "@/components/Shared/theme-script";
import Link from "next/link";
import { body, display, englishBody, englishDisplay } from "@/config/fonts";
import { dict } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export const metadata = { title: "404 · " + dict.rtl.errors.notFoundTitle };

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className={`${body.variable} ${display.variable} ${englishBody.variable} ${englishDisplay.variable} antialiased`}>
        <main className="page-width grid min-h-dvh content-center justify-items-center gap-6 py-8 text-center">
          <span className="star8 size-10 bg-accent" aria-hidden />
          <h1 className="border-y py-5">404 · {dict.rtl.errors.notFoundTitle}</h1>
          <p lang="en" dir="ltr" className="font-[family-name:var(--newsreader)] text-2xl">{dict.ltr.errors.notFoundTitle}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild><Link href="/">{dict.rtl.errors.home}</Link></Button>
            <Button variant="outline" asChild><Link lang="en" href="/en">{dict.ltr.errors.home}</Link></Button>
          </div>
        </main>
      </body>
    </html>
  );
}
