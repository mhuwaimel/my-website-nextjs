import mail from "@sendgrid/mail";
import { siteConfig } from "@/config/seo";

const requests = new Map<string, { count: number; until: number }>();
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const failure = (status: number) => Response.json({ ok: false }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== siteConfig.url && origin !== new URL(request.url).origin) return failure(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return failure(415);
  const size = Number(request.headers.get("content-length"));
  if (!size || size > 32768) return failure(413);

  const body = await request.json().catch(() => null);
  const field = (name: string) => typeof body?.[name] === "string" ? body[name].trim() as string : "";
  const name = field("name"), email = field("email"), subject = field("subject"), message = field("message");
  if (!name || !subject || !message || !emailPattern.test(email) ||
      name.length > 100 || email.length > 254 || subject.length > 160 || message.length > 5000 ||
      /[\r\n]/.test(name + email + subject)) return failure(400);

  const { SENDGRID_API_KEY: key, CONTACT_FROM_EMAIL: from, CONTACT_TO_EMAIL: to } = process.env;
  if (!key || !from || !to || !emailPattern.test(from) || !emailPattern.test(to)) return failure(503);

  // Best effort per instance. Enforce a shared limit at the hosting edge as well.
  const now = Date.now();
  for (const [id, entry] of requests) if (entry.until <= now) requests.delete(id);
  const client = request.headers.get("x-vercel-forwarded-for") || "local";
  const entry = requests.get(client) ?? { count: 0, until: now + 600_000 };
  if (entry.count >= 5 || requests.size >= 5000) return failure(429);
  entry.count++;
  requests.set(client, entry);
  try {
    mail.setApiKey(key);
    const [response] = await mail.send({
      from, to, replyTo: email, subject,
      text: name + " <" + email + ">\n\n" + message,
    });
    if (response.statusCode !== 202) return failure(502);
    return Response.json({ ok: true }, { status: 202 });
  } catch {
    return failure(502);
  }
}
