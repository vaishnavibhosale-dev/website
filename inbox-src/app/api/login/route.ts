import { checkPassword, clientIp, recordFailure, sameOrigin, startSession, tooManyAttempts } from "@/lib/auth";

export async function POST(req: Request) {
  const back = (q = "") => Response.redirect(new URL(`/${q}`, req.url), 303);
  if (!sameOrigin(req)) return back("?e=origin");
  const ip = clientIp(req.headers);
  if (await tooManyAttempts(ip)) return back("?e=locked");
  const password = String((await req.formData()).get("password") ?? "");
  if (!(await checkPassword(password))) {
    await recordFailure(ip);
    await new Promise((r) => setTimeout(r, 600));
    return back("?e=wrong");
  }
  await startSession();
  return back();
}
