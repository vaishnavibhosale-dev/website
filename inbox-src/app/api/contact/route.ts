import { ensureSchema, sql } from "@/lib/db";
import { clientIp } from "@/lib/auth";

// The portfolio is a static site on another domain, so this endpoint allows it by CORS.
const ALLOWED = new Set([
  "https://vaishnavibhosale.com",
  "https://www.vaishnavibhosale.com",
  "https://vaishnavibhosale-dev.github.io",
  "http://localhost:3000",
]);

function cors(origin: string | null) {
  const h: Record<string, string> = { Vary: "Origin" };
  if (origin && ALLOWED.has(origin)) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type";
    h["Access-Control-Max-Age"] = "86400";
  }
  return h;
}

export function OPTIONS(req: Request) {
  return new Response(null, { status: 204, headers: cors(req.headers.get("origin")) });
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  const headers = cors(req.headers.get("origin"));
  const json = (body: object, status = 200) => Response.json(body, { status, headers });

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ ok: false, error: "Bad request" }, 400);
  }
  // Hidden field that only bots fill in: pretend it worked.
  if (clip(data.website, 200)) return json({ ok: true });

  const first = clip(data.first, 100);
  const last = clip(data.last, 100);
  const email = clip(data.email, 200);
  const message = clip(data.message, 5000);
  if (!first || !last || !message || !EMAIL.test(email)) return json({ ok: false, error: "Please fill in every field" }, 422);

  const ip = clientIp(req.headers);
  try {
    await ensureSchema();
    // A light flood guard: 5 messages per IP per 10 minutes.
    const recent = await sql`SELECT count(*)::int AS n FROM messages WHERE ip = ${ip} AND created_at > now() - interval '10 minutes'`;
    if ((recent[0]?.n as number) >= 5) return json({ ok: false, error: "Too many messages, try again later" }, 429);
    await sql`INSERT INTO messages (first_name, last_name, email, message, ip, user_agent)
              VALUES (${first}, ${last}, ${email}, ${message}, ${ip}, ${clip(req.headers.get("user-agent"), 300)})`;
    return json({ ok: true });
  } catch (e) {
    console.error("contact insert failed", e);
    return json({ ok: false, error: "Could not save the message" }, 500);
  }
}
