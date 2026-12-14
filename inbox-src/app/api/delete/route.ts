import { isSignedIn, sameOrigin } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function POST(req: Request) {
  if (!sameOrigin(req) || !(await isSignedIn())) return new Response("Not allowed", { status: 403 });
  const form = await req.formData();
  const id = Number(form.get("id"));
  if (Number.isInteger(id)) await sql`DELETE FROM messages WHERE id = ${id}`;
  const back = String(form.get("back") ?? "/");
  return Response.redirect(new URL(back.startsWith("/") && !back.startsWith("//") ? back : "/", req.url), 303);
}
