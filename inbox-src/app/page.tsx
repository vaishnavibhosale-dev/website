import { isSignedIn } from "@/lib/auth";
import { findMessages } from "@/lib/db";

export const dynamic = "force-dynamic";

type Search = { q?: string; from?: string; to?: string; e?: string };

const ERRORS: Record<string, string> = {
  wrong: "That password isn’t right.",
  locked: "Too many tries. Wait 15 minutes and try again.",
  origin: "Please sign in from this page.",
};

export default async function Home({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  if (!(await isSignedIn())) return <Login error={sp.e ? ERRORS[sp.e] : undefined} />;

  const filters = { q: sp.q ?? "", from: sp.from ?? "", to: sp.to ?? "" };
  const rows = await findMessages(filters);
  const qs = new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString();
  const filtered = Boolean(qs);
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

  return (
    <main className="wrap">
      <header className="top">
        <div>
          <h1>Messages</h1>
          <p className="muted">
            {rows.length} {rows.length === 1 ? "response" : "responses"}
            {filtered ? " match your filters" : " from your portfolio’s contact form"}
          </p>
        </div>
        <nav className="actions">
          <a className="btn" href={`/api/export${qs ? `?${qs}` : ""}`}>
            Export CSV
          </a>
          <a className="btn ghost" href="/settings">
            Settings
          </a>
          <form action="/api/logout" method="post">
            <button className="btn ghost">Sign out</button>
          </form>
        </nav>
      </header>

      <form className="filters" method="get">
        <label>
          Search
          <input name="q" defaultValue={filters.q} placeholder="Name, email or words in the message" />
        </label>
        <label>
          From
          <input type="date" name="from" defaultValue={filters.from} />
        </label>
        <label>
          To
          <input type="date" name="to" defaultValue={filters.to} />
        </label>
        <button className="btn">Filter</button>
        {filtered && (
          <a className="btn ghost" href="/">
            Clear
          </a>
        )}
      </form>

      {rows.length === 0 ? (
        <p className="empty">{filtered ? "Nothing matches these filters." : "No messages yet. They’ll appear here as soon as someone writes."}</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Received</th>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="nowrap" data-label="Received">
                    {fmt.format(new Date(r.created_at))}
                  </td>
                  <td data-label="Name">
                    {r.first_name} {r.last_name}
                  </td>
                  <td data-label="Email">
                    <a href={`mailto:${r.email}`}>{r.email}</a>
                  </td>
                  <td className="msg" data-label="Message">
                    {r.message}
                  </td>
                  <td>
                    <form action="/api/delete" method="post">
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="back" value={`/${qs ? `?${qs}` : ""}`} />
                      <button className="link-danger" title="Delete this message">
                        Delete
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

function Login({ error }: { error?: string }) {
  return (
    <main className="login">
      <form action="/api/login" method="post" className="card">
        <h1>Messages</h1>
        <p className="muted">Sign in to see what people sent through your portfolio.</p>
        <label>
          Password
          <input type="password" name="password" autoComplete="current-password" required autoFocus />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn">Sign in</button>
      </form>
    </main>
  );
}
