import type { Metadata } from "next";
import Link from "next/link";
import { Flash } from "@/components/bits";
import { login } from "@/server/auth-actions";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Practice Minute desk.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string; next?: string }>;
}) {
  const query = await searchParams;
  const next = query.next && query.next.startsWith("/") ? query.next : "/desk";
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Sign in</p>
          <h1>Open the stand.</h1>
          <p className="lede">Use the account that matches your role. Players land on the desk. Clerks and the registrar can also open admin.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form action={login} className="form-card stack" style={{ padding: "1.1rem" }}>
          <input type="hidden" name="next" value={next} />
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" required autoComplete="username" />
          </label>
          <label className="field">
            <span>Password</span>
            <input name="password" type="password" required autoComplete="current-password" />
          </label>
          <button className="btn" type="submit">Sign in</button>
        </form>
        <div className="card">
          <h2>Accounts on this install</h2>
          <p>Registrar: admin@practiceminute.test / Admin12345!</p>
          <p>Clerk: staff@practiceminute.test / Staff12345!</p>
          <p>Player: user@practiceminute.test / User12345!</p>
        </div>
        <p>New player? <Link href="/register">Open a stand</Link>.</p>
      </div>
    </section>
  );
}
