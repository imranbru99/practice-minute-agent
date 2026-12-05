import type { Metadata } from "next";
import Link from "next/link";
import { Flash } from "@/components/bits";
import { register } from "@/server/auth-actions";

export const metadata: Metadata = {
  title: "Open a stand",
  description: "Create a Practice Minute player account with a weekly target of 40 minutes.",
  robots: { index: false, follow: false },
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const query = await searchParams;
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Register</p>
          <h1>Open a player stand.</h1>
          <p className="lede">Registration creates a player. The weekly target starts at 40 minutes. You can change it after you sign in. It does not create a clerk or a registrar.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form action={register} className="form-card stack" style={{ padding: "1.1rem" }}>
          <label className="field">
            <span>Name</span>
            <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label className="field">
            <span>Password</span>
            <input name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
            <small>8 to 72 characters.</small>
          </label>
          <button className="btn" type="submit">Create the account</button>
        </form>
        <p>Already on the stand? <Link href="/login">Sign in</Link>.</p>
      </div>
    </section>
  );
}
