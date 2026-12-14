import { redirect } from "next/navigation";
import { isSignedIn } from "@/lib/auth";

export const dynamic = "force-dynamic";

const NOTES: Record<string, string> = {
  current: "Your current password isn’t right.",
  short: "Use at least 10 characters.",
  match: "The two new passwords don’t match.",
};

export default async function Settings({ searchParams }: { searchParams: Promise<{ e?: string; ok?: string }> }) {
  if (!(await isSignedIn())) redirect("/");
  const sp = await searchParams;
  return (
    <main className="login">
      <form action="/api/password" method="post" className="card">
        <a href="/" className="muted back">
          ← Back to messages
        </a>
        <h1>Change password</h1>
        <label>
          Current password
          <input type="password" name="current" autoComplete="current-password" required />
        </label>
        <label>
          New password
          <input type="password" name="next" autoComplete="new-password" minLength={10} required />
        </label>
        <label>
          New password again
          <input type="password" name="confirm" autoComplete="new-password" minLength={10} required />
        </label>
        {sp.e && <p className="error">{NOTES[sp.e]}</p>}
        {sp.ok && <p className="okay">Password changed. Other devices have been signed out.</p>}
        <button className="btn">Save</button>
      </form>
    </main>
  );
}
