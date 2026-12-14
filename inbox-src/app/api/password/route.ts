import { checkPassword, isSignedIn, sameOrigin, setPassword, startSession } from "@/lib/auth";

export async function POST(req: Request) {
  const back = (q: string) => Response.redirect(new URL(`/settings?${q}`, req.url), 303);
  if (!sameOrigin(req) || !(await isSignedIn())) return new Response("Not allowed", { status: 403 });
  const form = await req.formData();
  const current = String(form.get("current") ?? "");
  const next = String(form.get("next") ?? "");
  if (!(await checkPassword(current))) return back("e=current");
  if (next.length < 10) return back("e=short");
  if (next !== String(form.get("confirm") ?? "")) return back("e=match");
  await setPassword(next);
  await startSession(); // keep this browser signed in; others are signed out
  return back("ok=1");
}
