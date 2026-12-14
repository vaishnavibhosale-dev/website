import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { ensureSchema, sql } from "./db";

const COOKIE = "inbox_session";
const DAY = 24 * 60 * 60;
const SESSION_DAYS = 7;

/** Random signing key, made once and kept in the database (never in code or chat). */
let secretCache: string | null = null;
async function secret() {
  if (secretCache) return secretCache;
  await ensureSchema();
  await sql`INSERT INTO settings (key, value) VALUES ('session_secret', ${randomBytes(48).toString("base64url")})
            ON CONFLICT (key) DO NOTHING`;
  const rows = await sql`SELECT value FROM settings WHERE key = 'session_secret'`;
  secretCache = rows[0].value as string;
  return secretCache;
}

/** "scrypt$<salt hex>$<hash hex>" */
export function hashPassword(password: string) {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

function verifyHash(password: string, stored: string) {
  const [kind, saltHex, hashHex] = stored.split("$");
  if (kind !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = scryptSync(password, Buffer.from(saltHex, "hex"), expected.length);
  return timingSafeEqual(actual, expected);
}

/**
 * A password changed from the dashboard (stored hashed) wins; until then the
 * ADMIN_PASSWORD environment variable, which the owner sets in Vercel.
 */
export async function checkPassword(password: string) {
  await ensureSchema();
  const rows = await sql`SELECT value FROM settings WHERE key = 'password_hash'`;
  const stored = rows[0]?.value as string | undefined;
  if (stored) return verifyHash(password, stored);
  const env = process.env.ADMIN_PASSWORD;
  if (!env || env.length < 8) return false;
  const a = createHmac("sha256", "cmp").update(password).digest();
  const b = createHmac("sha256", "cmp").update(env).digest();
  return timingSafeEqual(a, b);
}

export async function setPassword(password: string) {
  await ensureSchema();
  const value = hashPassword(password);
  await sql`INSERT INTO settings (key, value) VALUES ('password_hash', ${value})
            ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`;
  // Changing the password signs out every other session.
  await sql`INSERT INTO settings (key, value) VALUES ('session_epoch', ${String(Date.now())})
            ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`;
}

async function epoch() {
  const rows = await sql`SELECT value FROM settings WHERE key = 'session_epoch'`;
  return Number(rows[0]?.value ?? 0);
}

async function sign(payload: string) {
  return createHmac("sha256", await secret()).update(payload).digest("base64url");
}

export async function startSession() {
  const issued = Date.now();
  const expires = issued + SESSION_DAYS * DAY * 1000;
  const payload = `${issued}.${expires}`;
  (await cookies()).set(COOKIE, `${payload}.${await sign(payload)}`, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_DAYS * DAY,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isSignedIn() {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return false;
  const [issued, expires, mac] = raw.split(".");
  if (!issued || !expires || !mac) return false;
  const good = Buffer.from(await sign(`${issued}.${expires}`));
  const given = Buffer.from(mac);
  if (good.length !== given.length || !timingSafeEqual(good, given)) return false;
  if (Date.now() > Number(expires)) return false;
  await ensureSchema();
  return Number(issued) >= (await epoch());
}

/** At most 5 failed sign-ins per IP per 15 minutes. */
export async function tooManyAttempts(ip: string) {
  await ensureSchema();
  await sql`DELETE FROM login_attempts WHERE at < now() - interval '1 day'`;
  const rows = await sql`SELECT count(*)::int AS n FROM login_attempts WHERE ip = ${ip} AND at > now() - interval '15 minutes'`;
  return (rows[0]?.n as number) >= 5;
}

export async function recordFailure(ip: string) {
  await sql`INSERT INTO login_attempts (ip) VALUES (${ip})`;
}

export function clientIp(h: Headers) {
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

/** For forms posted from the dashboard: only accept same-origin requests. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  return !origin || origin === new URL(req.url).origin;
}
