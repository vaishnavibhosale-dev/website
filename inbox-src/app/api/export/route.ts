import { isSignedIn } from "@/lib/auth";
import { findMessages } from "@/lib/db";

const cell = (v: string) => {
  // Quote for CSV and stop spreadsheet apps from running formulas.
  const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
};

export async function GET(req: Request) {
  if (!(await isSignedIn())) return new Response("Not allowed", { status: 403 });
  const p = new URL(req.url).searchParams;
  const rows = await findMessages({ q: p.get("q") ?? "", from: p.get("from") ?? "", to: p.get("to") ?? "" }, 100000);
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", dateStyle: "short", timeStyle: "short" });
  const lines = [
    ["Received (IST)", "First name", "Last name", "Email", "Message"].map(cell).join(","),
    ...rows.map((r) => [fmt.format(new Date(r.created_at)), r.first_name, r.last_name, r.email, r.message].map(cell).join(",")),
  ];
  const day = new Date().toISOString().slice(0, 10);
  return new Response("﻿" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="portfolio-messages-${day}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
