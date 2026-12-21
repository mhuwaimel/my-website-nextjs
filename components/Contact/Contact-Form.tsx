"use client";

import { type FormEvent, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Chapter } from "@/components/Shared/Chapter";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/components/providers/PreferencesProvider";

type ContactErrors = Partial<
  Record<"name" | "email" | "subject" | "message", boolean>
>;

export default function ContactForm() {
  const { t, isRTL } = usePreferences();
  const form = useRef<HTMLFormElement | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});

  const validate = () => {
    const e: ContactErrors = {};
    if (!name.trim()) e.name = true;
    if (!email.trim()) e.email = true;
    if (!subject.trim()) e.subject = true;
    if (!message.trim()) e.message = true;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (!validate()) return;
    setFallback(false);
    setLoading(true);
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok || (await res.json()).ok !== true) throw new Error("Delivery not confirmed");
      toast.success(t.form.successTitle, { description: t.form.successDescription });
      setSent(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setTimeout(() => setSent(false), 2600);
    } catch {
      setFallback(true);
      toast.error(t.form.errorTitle, { description: t.form.errorDescription });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Chapter number={isRTL ? "٠٥" : "05"} label={t.sections.contactKicker}>
      <h1 id="contact" className="mb-6">{t.sections.contactTitle}</h1>
      <div className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
        <form ref={form} onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
          {([
            ["name", name, setName, t.form.phName],
            ["email", email, setEmail, t.form.phEmail],
            ["subject", subject, setSubject, t.form.phSubject],
            ["message", message, setMessage, t.form.phMessage],
          ] as const).map(([key, value, update, placeholder]) => {
            const props = {
              maxLength: { name: 100, email: 254, subject: 160, message: 5000 }[key],
              name: key, id: key, value, placeholder, required: true,
              "aria-invalid": !!errors[key],
              "aria-describedby": errors[key] ? key + "-error" : undefined,
            };
            return (
              <div key={key} className={key === "subject" || key === "message" ? "sm:col-span-2" : "min-w-0"}>
                <label htmlFor={key} className="font-semibold">{t.form[key]}</label>
                {key === "message" ?
                  <textarea {...props} className="field min-h-40" onChange={e => update(e.target.value)} /> :
                  <input {...props} className="field" type={key === "email" ? "email" : "text"}
                    autoComplete={key === "subject" ? undefined : key} onChange={e => update(e.target.value)} />}
                {errors[key] && <p id={key + "-error"} role="alert" className="text-base text-destructive">{t.form.required}</p>}
              </div>
            );
          })}
          <Button type="submit" size="lg" disabled={loading} className="justify-self-start" aria-live="polite">
            {loading && <Loader2 className="animate-spin" size={18} />}
            {loading ? t.form.sending : sent ? t.form.sent : t.form.send}
          </Button>
          {fallback && <p role="alert" className="sm:col-span-2">
            {isRTL ? "تعذّر الإرسال. " : "Delivery failed. "}
            <a className="ink-link" href={"mailto:alhuwaimel.m@gmail.com?subject=" + encodeURIComponent(subject)
              + "&body=" + encodeURIComponent(message + "\n\n" + name + " <" + email + ">")}>
              {isRTL ? "افتح الرسالة في تطبيق البريد" : "Open this draft in your email app"}
            </a>
          </p>}
        </form>
        <dl>
          <div className="border-t py-4">
            <dt className="text-accent">{t.contactInfo.email}</dt>
            <dd><a className="ink-link" dir="ltr" href="mailto:alhuwaimel.m@gmail.com">alhuwaimel.m@gmail.com</a></dd>
          </div>
          <div className="border-t py-4">
            <dt className="text-accent">{t.contactInfo.phone}</dt>
            <dd><a className="ink-link" dir="ltr" href="tel:+966505436532">+966 50 543 6532</a></dd>
          </div>
          <div className="border-t py-4">
            <dt className="text-accent">{t.contactInfo.location}</dt>
            <dd>{t.contactInfo.locationValue}</dd>
          </div>
        </dl>
      </div>
    </Chapter>
  );
}
